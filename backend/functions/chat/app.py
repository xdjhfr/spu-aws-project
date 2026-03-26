"""
POST /documents/{documentId}/chat

Answers a student's question using the document's extracted text as context.
Maintains a conversation history (last 10 messages) stored in DynamoDB.

Request body:
  { "message": "What is the main concept in chapter 3?" }

Response:
  { "reply": "Based on the document, chapter 3 covers..." }
"""
import json

from shared.auth import get_user_id
from shared.bedrock_client import invoke_claude, truncate_text
from shared.dynamo_client import (
    get_document,
    get_chat_history,
    save_chat_message,
    check_and_increment_usage,
)


_SYSTEM_PROMPT = """\
You are a helpful study tutor. Answer the student's question based ONLY on the
provided study material. If the answer is not found in the material, say so honestly.
Be concise but thorough. Match the language of the question (Thai or English).\
"""

_PROMPT_TEMPLATE = """\
Study Material:
{text}

Previous conversation:
{history}

Student's question: {message}

Answer the question based solely on the study material above.\
"""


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


def _format_history(messages: list[dict]) -> str:
    if not messages:
        return "(no previous messages)"
    lines = []
    for m in messages:
        role = "Student" if m.get("role") == "user" else "Tutor"
        content = m.get("content", "")
        lines.append(f"{role}: {content}")
    return "\n".join(lines)


def handler(event: dict, context) -> dict:
    try:
        user_id = get_user_id(event)
    except ValueError as exc:
        return _response(401, {"error": str(exc), "code": "UNAUTHORIZED"})

    document_id = (event.get("pathParameters") or {}).get("documentId")
    if not document_id:
        return _response(400, {"error": "Missing documentId", "code": "BAD_REQUEST"})

    try:
        body = json.loads(event.get("body") or "{}")
    except json.JSONDecodeError:
        return _response(400, {"error": "Invalid JSON body", "code": "BAD_REQUEST"})

    user_message = (body.get("message") or "").strip()
    if not user_message:
        return _response(400, {"error": "message is required", "code": "BAD_REQUEST"})

    if len(user_message) > 2000:
        return _response(400, {"error": "Message too long (max 2000 characters)", "code": "BAD_REQUEST"})

    doc = get_document(user_id, document_id)
    if not doc:
        return _response(404, {"error": "Document not found", "code": "NOT_FOUND"})

    if doc.get("status") != "ready":
        return _response(400, {"error": "Document is not ready yet", "code": "NOT_READY"})

    extracted_text = doc.get("extractedText", "").strip()
    if not extracted_text:
        return _response(400, {"error": "Document has no extracted text", "code": "NO_TEXT"})

    # Rate limiting
    if not check_and_increment_usage(user_id):
        return _response(429, {"error": "Daily AI request limit reached (50/day)", "code": "RATE_LIMIT"})

    # Fetch conversation history (last 10 messages)
    history = get_chat_history(document_id, limit=10)
    history_text = _format_history(history)

    prompt = _PROMPT_TEMPLATE.format(
        text=truncate_text(extracted_text, max_tokens=6000),
        history=history_text,
        message=user_message,
    )

    try:
        reply = invoke_claude(prompt, max_tokens=1024, system=_SYSTEM_PROMPT)
    except Exception as exc:
        print(f"ERROR calling Bedrock: {exc}")
        return _response(500, {"error": "AI chat failed", "code": "AI_ERROR"})

    # Persist both turns
    save_chat_message(document_id, user_id, role="user", content=user_message)
    save_chat_message(document_id, user_id, role="assistant", content=reply)

    return _response(200, {"reply": reply})
