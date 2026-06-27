from fastapi import APIRouter

from app.api.deps import CurrentUser, DbSession
from app.schemas.task import TaskCreate, TaskRead, TaskUpdate
from app.services.task_service import create_task, delete_task, list_tasks, update_task

router = APIRouter(prefix="/tasks", tags=["tasks"])


@router.get("", response_model=list[TaskRead])
def get_tasks(
    db: DbSession,
    current_user: CurrentUser,
    search: str | None = None,
    status: str | None = None,
) -> list[TaskRead]:
    return list_tasks(db, current_user.id, search=search, status_filter=status)


@router.post("", response_model=TaskRead, status_code=201)
def post_task(payload: TaskCreate, db: DbSession, current_user: CurrentUser) -> TaskRead:
    return create_task(db, payload, current_user.id)


@router.put("/{task_id}", response_model=TaskRead)
def put_task(task_id: str, payload: TaskUpdate, db: DbSession, current_user: CurrentUser) -> TaskRead:
    return update_task(db, task_id, current_user.id, payload)


@router.delete("/{task_id}", status_code=204)
def remove_task(task_id: str, db: DbSession, current_user: CurrentUser) -> None:
    delete_task(db, task_id, current_user.id)

