from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.models import Board, Column, Project
from app.schemas.board import BoardCreate


def list_boards(db: Session, owner_id: str) -> list[Board]:
    return list(
        db.scalars(
            select(Board)
            .join(Project)
            .where(Project.owner_id == owner_id)
            .options(selectinload(Board.columns))
            .order_by(Board.created_at.desc())
        )
    )


def create_board(db: Session, payload: BoardCreate, owner_id: str) -> Board:
    project = db.get(Project, payload.project_id)
    if not project or project.owner_id != owner_id:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Project not found")
    columns = payload.columns or [
        {"name": "Backlog", "position": 0},
        {"name": "In Progress", "position": 1},
        {"name": "Review", "position": 2},
        {"name": "Done", "position": 3},
    ]
    board = Board(name=payload.name, project_id=payload.project_id)
    db.add(board)
    db.flush()
    for column in columns:
        values = column.model_dump() if hasattr(column, "model_dump") else column
        db.add(Column(board_id=board.id, **values))
    db.commit()
    db.refresh(board)
    return board

