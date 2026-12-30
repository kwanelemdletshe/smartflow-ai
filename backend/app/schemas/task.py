from datetime import date, datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field

TaskPriority = Literal["low", "medium", "high"]
TaskStatus = Literal["pending", "completed"]


class TaskCreate(BaseModel):
    note_id: str
    title: str = Field(min_length=1, max_length=255)
    owner: str | None = None
    due_date: date | None = None
    priority: TaskPriority = "medium"


class TaskUpdate(BaseModel):
    title: str | None = None
    owner: str | None = None
    due_date: date | None = None
    priority: TaskPriority | None = None
    status: TaskStatus | None = None


class TaskRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    note_id: str
    title: str
    owner: str | None
    due_date: date | None
    priority: TaskPriority
    status: TaskStatus
    created_at: datetime
