from datetime import date
from typing import Literal
from datetime import datetime
from pydantic import ConfigDict
from pydantic import BaseModel, Field, field_validator


class NoteRequest(BaseModel):
    text: str = Field(
        min_length=1,
        max_length=20000,
        description="Unstructured notes to analyse"
    )

    @field_validator("text")
    @classmethod
    def validate_text(cls, value: str) -> str:
        value = value.strip()

        if not value:
            raise ValueError("Notes cannot be empty")

        return value


class TaskResponse(BaseModel):
    title: str = Field(
        description="A clear, actionable task"
    )

    owner: str | None = Field(
        description="Responsible person, or null if unknown"
    )

    due_date: date | None = Field(
        description="Deadline in YYYY-MM-DD format, or null"
    )

    priority: Literal[
        "low",
        "medium",
        "high"
    ] = Field(
        description="Suggested task priority"
    )


class NoteResponse(BaseModel):
    summary: str
    tasks: list[TaskResponse]


class NoteCreate(BaseModel):
    original_text: str = Field(min_length=1, max_length=20000)

    summary: str | None = None


class NoteRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    original_text: str
    summary: str | None
    created_at: datetime
