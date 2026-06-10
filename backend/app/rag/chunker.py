from dataclasses import dataclass


@dataclass
class TextChunk:
    content: str
    page_number: int | None
    section_title: str | None
    chunk_index: int


def chunk_documents(parts: list[dict], chunk_size: int = 1200, overlap: int = 180) -> list[TextChunk]:
    chunks: list[TextChunk] = []
    for part in parts:
        text = " ".join(part["text"].split())
        if not text:
            continue

        start = 0
        while start < len(text):
            end = min(start + chunk_size, len(text))
            chunk_text = text[start:end]
            chunks.append(
                TextChunk(
                    content=chunk_text,
                    page_number=part.get("page"),
                    section_title=part.get("section"),
                    chunk_index=len(chunks),
                )
            )
            if end == len(text):
                break
            start = max(end - overlap, start + 1)

    return chunks
