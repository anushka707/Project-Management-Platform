from datetime import date, datetime

from pydantic import BaseModel, ConfigDict, Field


class TaskCreate(BaseModel):
    title: str = Field(min_length=2, max_length=240)
    description: str | None = None
    priority: str = "medium"
    status: str = "todo"
    due_date: date | None = None
    labels: list[str] = Field(default_factory=list)
    project_id: str
    assigned_user_id: str | None = None


class TaskUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=2, max_length=240)
    description: str | None = None
    priority: str | None = None
    status: str | None = None
    due_date: date | None = None
    labels: list[str] | None = None
    project_id: str | None = None
    assigned_user_id: str | None = None


class TaskRead(TaskCreate):
    id: str
    created_by_id: str
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)

