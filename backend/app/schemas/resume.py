import uuid
from datetime import datetime
from pydantic import BaseModel, ConfigDict


class ResumeUploadResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    title: str
    original_filename: str
    file_type: str
    file_size_bytes: int
    sha256_checksum: str
    upload_status: str
    created_at: datetime


class ResumeExtractionResponse(BaseModel):
    resume_id: uuid.UUID
    filename: str
    file_type: str
    extraction_status: str
    page_count: int
    character_count: int
    extracted_text: str
    warnings: list[str] = []


class ResumeParseResponse(BaseModel):
    resume_id: uuid.UUID
    filename: str
    file_type: str
    extraction_status: str
    personal_information: dict[str, str | None]
    education: list[dict]
    experience: list[dict]
    projects: list[dict]
    certifications: list[dict]
    skills: list[dict[str, str]]
    warnings: list[str] = []

