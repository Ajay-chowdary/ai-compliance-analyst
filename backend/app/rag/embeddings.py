import hashlib
import math
import os

from openai import OpenAI

from app.core import get_settings


def embed_text(text: str) -> list[float]:
    settings = get_settings()
    if settings.openai_api_key:
        client = OpenAI(api_key=settings.openai_api_key)
        response = client.embeddings.create(model=settings.embedding_model, input=text)
        return response.data[0].embedding

    return deterministic_embedding(text)


def deterministic_embedding(text: str, dimensions: int = 1536) -> list[float]:
    """Local fallback that keeps the project runnable without an API key."""
    vector = [0.0] * dimensions
    tokens = text.lower().split()
    for token in tokens:
        digest = hashlib.sha256(token.encode("utf-8")).digest()
        index = int.from_bytes(digest[:4], "big") % dimensions
        sign = 1 if digest[4] % 2 == 0 else -1
        vector[index] += sign

    norm = math.sqrt(sum(value * value for value in vector)) or 1.0
    return [value / norm for value in vector]


def cosine_similarity(left: list[float], right: list[float]) -> float:
    if not left or not right:
        return 0.0
    limit = min(len(left), len(right))
    dot = sum(left[i] * right[i] for i in range(limit))
    left_norm = math.sqrt(sum(value * value for value in left[:limit])) or 1.0
    right_norm = math.sqrt(sum(value * value for value in right[:limit])) or 1.0
    return dot / (left_norm * right_norm)
