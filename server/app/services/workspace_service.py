from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import Workspace
from app.schemas.workspace import WorkspaceCreate, WorkspaceUpdate


def list_workspaces(db: Session, owner_id: str) -> list[Workspace]:
    return list(db.scalars(select(Workspace).where(Workspace.owner_id == owner_id).order_by(Workspace.created_at.desc())))


def get_workspace(db: Session, workspace_id: str, owner_id: str) -> Workspace:
    workspace = db.get(Workspace, workspace_id)
    if not workspace or workspace.owner_id != owner_id:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Workspace not found")
    return workspace


def create_workspace(db: Session, payload: WorkspaceCreate, owner_id: str) -> Workspace:
    workspace = Workspace(**payload.model_dump(), owner_id=owner_id)
    db.add(workspace)
    db.commit()
    db.refresh(workspace)
    return workspace


def update_workspace(db: Session, workspace_id: str, owner_id: str, payload: WorkspaceUpdate) -> Workspace:
    workspace = get_workspace(db, workspace_id, owner_id)
    for key, value in payload.model_dump(exclude_unset=True).items():
        setattr(workspace, key, value)
    db.commit()
    db.refresh(workspace)
    return workspace


def delete_workspace(db: Session, workspace_id: str, owner_id: str) -> None:
    workspace = get_workspace(db, workspace_id, owner_id)
    db.delete(workspace)
    db.commit()

