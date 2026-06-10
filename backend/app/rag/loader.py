from pathlib import Path

from docx import Document as DocxDocument
from pypdf import PdfReader


def extract_text(path: str) -> list[dict]:
    file_path = Path(path)
    suffix = file_path.suffix.lower()

    if suffix == ".pdf":
        return _extract_pdf(file_path)
    if suffix == ".docx":
        return _extract_docx(file_path)
    if suffix in {".txt", ".md", ".markdown"}:
        return [{"text": file_path.read_text(encoding="utf-8", errors="ignore"), "page": None, "section": None}]

    raise ValueError(f"Unsupported file type: {suffix}")


def _extract_pdf(path: Path) -> list[dict]:
    reader = PdfReader(str(path))
    pages: list[dict] = []
    for index, page in enumerate(reader.pages, start=1):
        pages.append({"text": page.extract_text() or "", "page": index, "section": None})
    return pages


def _extract_docx(path: Path) -> list[dict]:
    doc = DocxDocument(str(path))
    sections: list[dict] = []
    current_heading: str | None = None
    buffer: list[str] = []

    for paragraph in doc.paragraphs:
        text = paragraph.text.strip()
        if not text:
            continue
        if paragraph.style and paragraph.style.name.startswith("Heading"):
            if buffer:
                sections.append({"text": "\n".join(buffer), "page": None, "section": current_heading})
                buffer = []
            current_heading = text
        else:
            buffer.append(text)

    if buffer:
        sections.append({"text": "\n".join(buffer), "page": None, "section": current_heading})

    return sections or [{"text": "\n".join(p.text for p in doc.paragraphs), "page": None, "section": None}]
