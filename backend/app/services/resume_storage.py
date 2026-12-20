import hashlib
import os
import re
import uuid
from pathlib import Path
from fastapi import HTTPException, UploadFile, status

ALLOWED_EXTENSIONS = {".pdf": "pdf", ".docx": "docx"}
PDF_SIGNATURE = b"%PDF-"
DOCX_SIGNATURE = b"PK\x03\x04"
CHUNK_SIZE = 64 * 1024  # 64 KB chunks


def sanitize_filename(raw_name: str | None) -> str:
    """Strip path traversal components and control characters."""
    if not raw_name:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Missing filename",
        )
    # Remove any directory path (both POSIX and Windows separators)
    base = Path(raw_name.replace("\\", "/")).name
    base = re.sub(r"[^\w.\- ()]", "_", base).strip()
    if not base or base in {".", ".."}:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid filename",
        )
    return base[:255]


def validate_extension(filename: str) -> str:
    ext = Path(filename).suffix.lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Unsupported file format. Only PDF (.pdf) and DOCX (.docx) files are allowed.",
        )
    return ALLOWED_EXTENSIONS[ext]


def _validate_signature(header: bytes, file_type: str) -> None:
    if file_type == "pdf" and not header.startswith(PDF_SIGNATURE):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid PDF file signature.",
        )
    if file_type == "docx" and not header.startswith(DOCX_SIGNATURE):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid DOCX file signature.",
        )


def save_resume_file(
    upload: UploadFile,
    user_id: uuid.UUID,
    storage_root: str,
    max_bytes: int,
) -> tuple[str, str, str, int, str]:
    """
    Validate and stream an uploaded resume file to private local storage.
    Returns (original_filename, storage_key, file_type, size_bytes, sha256_hex).
    """
    original_filename = sanitize_filename(upload.filename)
    file_type = validate_extension(original_filename)
    ext = f".{file_type}"

    storage_name = f"{uuid.uuid4().hex}{ext}"
    storage_key = f"{user_id}/{storage_name}"

    root_path = Path(storage_root).resolve()
    user_dir = (root_path / str(user_id)).resolve()
    if root_path not in user_dir.parents:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid storage path.",
        )
    user_dir.mkdir(parents=True, exist_ok=True)
    target_path = user_dir / storage_name

    hasher = hashlib.sha256()
    total_bytes = 0
    header_checked = False

    try:
        with open(target_path, "wb") as out:
            while True:
                chunk = upload.file.read(CHUNK_SIZE)
                if not chunk:
                    break
                if not header_checked:
                    _validate_signature(chunk[:8], file_type)
                    header_checked = True
                total_bytes += len(chunk)
                if total_bytes > max_bytes:
                    raise HTTPException(
                        status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
                        detail=f"File exceeds maximum allowed size of {max_bytes // (1024 * 1024)} MB.",
                    )
                hasher.update(chunk)
                out.write(chunk)

        if total_bytes == 0:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Uploaded file is empty.",
            )
    except Exception:
        remove_stored_file(storage_root, storage_key)
        raise

    return original_filename, storage_key, file_type, total_bytes, hasher.hexdigest()


def remove_stored_file(storage_root: str, storage_key: str) -> None:
    """Safely delete a stored resume file if it exists."""
    try:
        root_path = Path(storage_root).resolve()
        target = (root_path / storage_key).resolve()
        if root_path in target.parents and target.is_file():
            os.remove(target)
    except OSError:
        pass

