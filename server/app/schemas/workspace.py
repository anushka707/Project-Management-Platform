from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class WorkspaceCreate(BaseModel):
    name: str = Field(min_length=2, max_length=160)
    description: str | None = None


class WorkspaceUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=2, max_length=160)
    description: str | None = None


class WorkspaceRead(WorkspaceCreate):
    id: str
    owner_id: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

