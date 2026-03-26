"""
POST /documents/{documentId}/process

Triggers Textract on the uploaded S3 file and stores the extracted text.
Updates document status: uploading → processing → ready (or error).

Textract strategy:
  - Images (JPEG, PNG, etc.): start_document_text_detection (async, works for images too)
  - PDFs: start_document_text_detection (async, supports multi-page)
  Polls up to 110 seconds (Lambda timeout is 120s).

Response:
  { "status": "processing", "documentId": "..." }
"""
import json
import os
import time

import boto3

from shared.auth import get_user_id
from shared.dynamo_client import get_document, update_document

_textract = None


def _get_textract():
    global _textract
    if _textract is None:
        _textract = boto3.client(
            "textract", region_name=os.environ.get("AWS_REGION", "ap-southeast-1")
        )
    return _textract


def _cors_headers() -> dict:
    return {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type,Authorization",
    }


def _response(status: int, body: dict) -> dict:
    return {
        "statusCode": status,
        "headers": _cors_headers(),
        "body": json.dumps(body, ensure_ascii=False),
    }


def _extract_lines_from_blocks(blocks: list) -> str:
    return "\n".join(b["Text"] for b in blocks if b.get("BlockType") == "LINE")


def _run_textract_async(bucket: str, s3_key: str) -> str:
    """
    Run Textract asynchronously and poll until complete.
    Returns the extracted text or raises on failure/timeout.
    """
    textract = _get_textract()

    response = textract.start_document_text_detection(
        DocumentLocation={"S3Object": {"Bucket": bucket, "Name": s3_key}}
    )
    job_id = response["JobId"]

    # Poll up to 110 seconds (Lambda timeout is 120s)
    deadline = time.time() + 110
    poll_interval = 3

    while time.time() < deadline:
        time.sleep(poll_interval)
        result = textract.get_document_text_detection(JobId=job_id)
        job_status = result["JobStatus"]

        if job_status == "SUCCEEDED":
            break
        elif job_status == "FAILED":
            error_msg = result.get("StatusMessage", "Textract job failed")
            raise RuntimeError(f"Textract FAILED: {error_msg}")
        # PARTIAL or IN_PROGRESS → keep polling

    else:
        raise TimeoutError("Textract job did not complete within 110 seconds")

    # Collect all pages (handle pagination)
    all_blocks = list(result.get("Blocks", []))
    while "NextToken" in result:
        result = textract.get_document_text_detection(
            JobId=job_id, NextToken=result["NextToken"]
        )
        all_blocks.extend(result.get("Blocks", []))

    return _extract_lines_from_blocks(all_blocks)


def handler(event: dict, context) -> dict:
    try:
        user_id = get_user_id(event)
    except ValueError as exc:
        return _response(401, {"error": str(exc), "code": "UNAUTHORIZED"})

    document_id = (event.get("pathParameters") or {}).get("documentId")
    if not document_id:
        return _response(400, {"error": "Missing documentId in path", "code": "BAD_REQUEST"})

    # Verify the document belongs to this user
    doc = get_document(user_id, document_id)
    if not doc:
        return _response(404, {"error": "Document not found", "code": "NOT_FOUND"})

    if doc.get("status") == "ready":
        return _response(200, {"status": "ready", "documentId": document_id})

    bucket = os.environ["UPLOAD_BUCKET"]
    s3_key = doc.get("s3Key", "")

    # Mark as processing
    update_document(user_id, document_id, status="processing")

    try:
        extracted_text = _run_textract_async(bucket, s3_key)

        if not extracted_text.strip():
            raise ValueError("Textract returned empty text — document may be blank or unreadable")

        update_document(
            user_id,
            document_id,
            status="ready",
            extractedText=extracted_text,
        )
        return _response(200, {"status": "ready", "documentId": document_id})

    except Exception as exc:
        print(f"ERROR processing document {document_id}: {exc}")
        update_document(
            user_id,
            document_id,
            status="error",
            errorMessage=str(exc)[:500],
        )
        return _response(500, {"error": "Document processing failed", "code": "PROCESSING_ERROR"})
