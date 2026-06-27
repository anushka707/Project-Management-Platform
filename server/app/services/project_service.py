from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import Project, Workspace
from app.schemas.project import ProjectCreate, ProjectUpdate
from app.services.activity_service import record_activity


def list_projects(db: Session, owner_id: str) -> list[Project]:
    return list(db.scalars(select(Project).where(Project.owner_id == owner_id).order_by(Project.updated_at.desc())))


def get_project(db: Session, project_id: str, owner_id: str) -> Project:
    project = db.get(Project, project_id)
    if not project or project.owner_id != owner_id:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Project not found")
    return project


def create_project(db: Session, payload: ProjectCreate, owner_id: str) -> Project:
    workspace = db.get(Workspace, payload.workspace_id)
    if not workspace or workspace.owner_id != owner_id:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Workspace not found")
    project = Project(**payload.model_dump(), owner_id=owner_id, key=payload.key.upper())
    db.add(project)
    db.flush()
    record_activity(db, actor_id=owner_id, action="created", entity_type="project", entity_id=project.id, detail=project.name)
    db.commit()
    db.refresh(project)
    return project


def update_project(db: Session, project_id: str, owner_id: str, payload: ProjectUpdate) -> Project:
    project = get_project(db, project_id, owner_id)
    values = payload.model_dump(exclude_unset=True)
    if "key" in values and values["key"]:
        values["key"] = values["key"].upper()
    for key, value in values.items():
        setattr(project, key, value)
    record_activity(db, actor_id=owner_id, action="updated", entity_type="project", entity_id=project.id, detail=project.name)
    db.commit()
    db.refresh(project)
    return project


def delete_project(db: Session, project_id: str, owner_id: str) -> None:
    project = get_project(db, project_id, owner_id)
    record_activity(db, actor_id=owner_id, action="deleted", entity_type="project", entity_id=project.id, detail=project.name)
    db.delete(project)
    db.commit()

