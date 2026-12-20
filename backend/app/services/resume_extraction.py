from dataclasses import dataclass, field
from pathlib import Path
from docx import Document
from docx.opc.exceptions import PackageNotFoundError
from pypdf import PdfReader
from pypdf.errors import PdfReadError

MAX_EXTRACTED_CHARS = 200_000


@dataclass
class ExtractionResult:
    extraction_status: str  # "success" | "ocr_required" | "empty" | "error"
    extracted_text: str = ""
    page_count: int = 0
    character_count: int = 0
    warnings: list[str] = field(default_factory=list)


def extract_pdf_text(file_path: Path) -> ExtractionResult:
    """Safely extract selectable text from a PDF using pypdf."""
    try:
        reader = PdfReader(str(file_path))
        if reader.is_encrypted:
            return ExtractionResult(
                extraction_status="error",
                warnings=["PDF is encrypted and cannot be extracted without a password."],
            )

        page_count = len(reader.pages)
        if page_count == 0:
            return ExtractionResult(
                extraction_status="empty",
                page_count=0,
                warnings=["PDF contains no pages."],
            )

        pages_text: list[str] = []
        warnings: list[str] = []
        for idx, page in enumerate(reader.pages, start=1):
            text = (page.extract_text() or "").strip()
            if text:
                pages_text.append(f"--- Page {idx} ---\n{text}")

        full_text = "\n\n".join(pages_text).strip()
        if not full_text:
            return ExtractionResult(
                extraction_status="ocr_required",
                page_count=page_count,
                warnings=[
                    "No selectable text found in PDF. The document appears to be scanned/image-only and requires OCR."
                ],
            )

        if len(full_text) > MAX_EXTRACTED_CHARS:
            full_text = full_text[:MAX_EXTRACTED_CHARS]
            warnings.append(
                f"Extracted text was truncated to {MAX_EXTRACTED_CHARS} characters."
            )

        return ExtractionResult(
            extraction_status="success",
            extracted_text=full_text,
            page_count=page_count,
            character_count=len(full_text),
            warnings=warnings,
        )
    except (PdfReadError, OSError, ValueError):
        return ExtractionResult(
            extraction_status="error",
            warnings=["Failed to read PDF. The file may be corrupted or malformed."],
        )


def extract_docx_text(file_path: Path) -> ExtractionResult:
    """Safely extract paragraph and table text from a DOCX using python-docx."""
    try:
        doc = Document(str(file_path))
        blocks: list[str] = []
        warnings: list[str] = []

        for para in doc.paragraphs:
            text = para.text.strip()
            if text:
                blocks.append(text)

        for table in doc.tables:
            for row in table.rows:
                cells = [cell.text.strip() for cell in row.cells if cell.text.strip()]
                if cells:
                    blocks.append(" | ".join(cells))

        full_text = "\n".join(blocks).strip()
        if not full_text:
            return ExtractionResult(
                extraction_status="empty",
                page_count=0,
                warnings=["DOCX document contains no readable text."],
            )

        if len(full_text) > MAX_EXTRACTED_CHARS:
            full_text = full_text[:MAX_EXTRACTED_CHARS]
            warnings.append(
                f"Extracted text was truncated to {MAX_EXTRACTED_CHARS} characters."
            )

        return ExtractionResult(
            extraction_status="success",
            extracted_text=full_text,
            page_count=0,
            character_count=len(full_text),
            warnings=warnings,
        )
    except (PackageNotFoundError, OSError, ValueError, KeyError):
        return ExtractionResult(
            extraction_status="error",
            warnings=["Failed to read DOCX. The file may be corrupted or malformed."],
        )


def extract_resume_text(file_path: Path, file_type: str) -> ExtractionResult:
    """Dispatch text extraction based on trusted stored file_type ('pdf' or 'docx')."""
    if file_type == "pdf":
        return extract_pdf_text(file_path)
    if file_type == "docx":
        return extract_docx_text(file_path)
    return ExtractionResult(
        extraction_status="error",
        warnings=[f"Unsupported file type: {file_type}"],
    )

