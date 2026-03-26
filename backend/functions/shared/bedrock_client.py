"""
Thin wrapper around Bedrock Runtime for calling Claude Haiku.
"""
import json
import os
import boto3

_bedrock = None


def _get_client():
    global _bedrock
    if _bedrock is None:
        region = os.environ.get("BEDROCK_REGION", "ap-southeast-1")
        _bedrock = boto3.client("bedrock-runtime", region_name=region)
    return _bedrock


MODEL_ID = os.environ.get(
    "BEDROCK_MODEL_ID",
    "global.anthropic.claude-haiku-4-5-20251001",
)

# Rough estimate: 1 token ≈ 4 characters
_CHARS_PER_TOKEN = 4
MAX_INPUT_TOKENS = 8000


def truncate_text(text: str, max_tokens: int = MAX_INPUT_TOKENS) -> str:
    """Truncate extracted text to stay within Bedrock input limits."""
    max_chars = max_tokens * _CHARS_PER_TOKEN
    if len(text) > max_chars:
        return text[:max_chars] + "\n\n[ข้อความถูกตัดเพราะยาวเกินไป]"
    return text


def invoke_claude(
    prompt: str,
    max_tokens: int = 1024,
    system: str = "",
) -> str:
    """
    Call Claude Haiku via Bedrock and return the text response.

    Args:
        prompt: User-turn message to send.
        max_tokens: Maximum tokens in the response.
        system: Optional system prompt.

    Returns:
        The model's text output.

    Raises:
        RuntimeError: If the Bedrock call fails.
    """
    client = _get_client()

    body: dict = {
        "anthropic_version": "bedrock-2023-05-31",
        "max_tokens": max_tokens,
        "messages": [{"role": "user", "content": prompt}],
    }
    if system:
        body["system"] = system

    try:
        response = client.invoke_model(
            modelId=MODEL_ID,
            contentType="application/json",
            accept="application/json",
            body=json.dumps(body),
        )
        result = json.loads(response["body"].read())
        return result["content"][0]["text"]
    except Exception as exc:
        raise RuntimeError(f"Bedrock invocation failed: {exc}") from exc


def invoke_claude_json(
    prompt: str,
    max_tokens: int = 1024,
    system: str = "",
) -> object:
    """
    Call Claude and parse the response as JSON.
    Claude is instructed to respond with only valid JSON.
    """
    raw = invoke_claude(prompt, max_tokens=max_tokens, system=system)

    # Strip markdown code fences if Claude adds them
    text = raw.strip()
    if text.startswith("```"):
        lines = text.splitlines()
        # Remove first and last fence lines
        text = "\n".join(lines[1:-1] if lines[-1].strip() == "```" else lines[1:])

    try:
        return json.loads(text)
    except json.JSONDecodeError as exc:
        raise ValueError(f"Claude did not return valid JSON: {exc}\nRaw: {raw[:500]}") from exc
