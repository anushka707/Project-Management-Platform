from fastapi import APIRouter

from app.api.deps import CurrentUser, DbSession
from app.schemas.workspace import WorkspaceCreate, WorkspaceRead, WorkspaceUpdate
from app.services.workspace_service import create_workspace, delete_workspace, list_workspaces, update_workspace

router = APIRouter(prefix="/workspaces", tags=["workspaces"])


@router.get("", response_model=list[WorkspaceRead])
def get_workspaces(db: DbSession, current_user: CurrentUser) -> list[WorkspaceRead]:
    return list_workspaces(db, current_user.id)


@router.post("", response_model=WorkspaceRead, status_code=201)
def post_workspace(payload: WorkspaceCreate, db: DbSession, current_user: CurrentUser) -> WorkspaceRead:
    return create_workspace(db, payload, current_user.id)


@router.put("/{workspace_id}", response_model=WorkspaceRead)
def put_workspace(
    workspace_id: str, payload: WorkspaceUpdate, db: DbSession, current_user: CurrentUser
) -> WorkspaceRead:
    return update_workspace(db, workspace_id, current_user.id, payload)


@router.delete("/{workspace_id}", status_code=204)
def remove_workspace(workspace_id: str, db: DbSession, current_user: CurrentUser) -> None:
    delete_workspace(db, workspace_id, current_user.id)

