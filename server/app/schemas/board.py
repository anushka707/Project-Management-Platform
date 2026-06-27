from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class ColumnCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    position: int = 0


class ColumnRead(ColumnCreate):
    id: str
    board_id: str

    model_config = ConfigDict(from_attributes=True)


class BoardCreate(BaseModel):
    name: str = Field(min_length=2, max_length=180)
    project_id: str
    columns: list[ColumnCreate] = Field(default_factory=list)


class BoardRead(BaseModel):
    id: str
    name: str
    project_id: str
    created_at: datetime
    columns: list[ColumnRead] = []

    model_config = ConfigDict(from_attributes=True)

