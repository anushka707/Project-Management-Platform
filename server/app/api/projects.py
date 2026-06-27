from fastapi import APIRouter

from app.api.deps import CurrentUser, DbSession
from app.schemas.project import ProjectCreate, ProjectRead, ProjectUpdate
from app.services.project_service import create_project, delete_project, list_projects, update_project

router = APIRouter(prefix="/projects", tags=["projects"])


@router.get("", response_model=list[ProjectRead])
def get_projects(db: DbSession, current_user: CurrentUser) -> list[ProjectRead]:
    return list_projects(db, current_user.id)


@router.post("", response_model=ProjectRead, status_code=201)
def post_project(payload: ProjectCreate, db: DbSession, current_user: CurrentUser) -> ProjectRead:
    return create_project(db, payload, current_user.id)


@router.put("/{project_id}", response_model=ProjectRead)
def put_project(project_id: str, payload: ProjectUpdate, db: DbSession, current_user: CurrentUser) -> ProjectRead:
    return update_project(db, project_id, current_user.id, payload)


@router.delete("/{project_id}", status_code=204)
def remove_project(project_id: str, db: DbSession, current_user: CurrentUser) -> None:
    delete_project(db, project_id, current_user.id)

