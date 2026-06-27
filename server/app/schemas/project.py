from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class ProjectCreate(BaseModel):
    name: str = Field(min_length=2, max_length=180)
    key: str = Field(min_length=2, max_length=12)
    description: str | None = None
    color: str = "#2563eb"
    workspace_id: str


class ProjectUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=2, max_length=180)
    key: str | None = Field(default=None, min_length=2, max_length=12)
    description: str | None = None
    color: str | None = None


class ProjectRead(ProjectCreate):
    id: str
    owner_id: str
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)

