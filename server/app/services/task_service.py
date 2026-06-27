from datetime import date

from fastapi import HTTPException, status
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models import Project, Task
from app.schemas.task import TaskCreate, TaskUpdate
from app.services.activity_service import record_activity


def _ensure_project_access(db: Session, project_id: str, owner_id: str) -> None:
    project = db.get(Project, project_id)
    if not project or project.owner_id != owner_id:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Project not found")


def list_tasks(db: Session, owner_id: str, *, search: str | None = None, status_filter: str | None = None) -> list[Task]:
    statement = select(Task).join(Project).where(Project.owner_id == owner_id)
    if search:
        statement = statement.where(func.lower(Task.title).contains(search.lower()))
    if status_filter:
        statement = statement.where(Task.status == status_filter)
    return list(db.scalars(statement.order_by(Task.updated_at.desc())))


def get_task(db: Session, task_id: str, owner_id: str) -> Task:
    task = db.get(Task, task_id)
    if not task:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")
    _ensure_project_access(db, task.project_id, owner_id)
    return task


def create_task(db: Session, payload: TaskCreate, owner_id: str) -> Task:
    _ensure_project_access(db, payload.project_id, owner_id)
    task = Task(**payload.model_dump(), created_by_id=owner_id)
    db.add(task)
    db.flush()
    record_activity(db, actor_id=owner_id, action="created", entity_type="task", entity_id=task.id, detail=task.title)
    db.commit()
    db.refresh(task)
    return task


def update_task(db: Session, task_id: str, owner_id: str, payload: TaskUpdate) -> Task:
    task = get_task(db, task_id, owner_id)
    values = payload.model_dump(exclude_unset=True)
    if values.get("project_id"):
        _ensure_project_access(db, values["project_id"], owner_id)
    for key, value in values.items():
        setattr(task, key, value)
    record_activity(db, actor_id=owner_id, action="updated", entity_type="task", entity_id=task.id, detail=task.title)
    db.commit()
    db.refresh(task)
    return task


def delete_task(db: Session, task_id: str, owner_id: str) -> None:
    task = get_task(db, task_id, owner_id)
    record_activity(db, actor_id=owner_id, action="deleted", entity_type="task", entity_id=task.id, detail=task.title)
    db.delete(task)
    db.commit()


def dashboard_counts(db: Session, owner_id: str) -> tuple[int, int, int, int]:
    tasks = list_tasks(db, owner_id)
    projects = db.scalar(select(func.count(Project.id)).where(Project.owner_id == owner_id)) or 0
    due_today = len([task for task in tasks if task.due_date == date.today()])
    completed = len([task for task in tasks if task.status == "done"])
    pending = len([task for task in tasks if task.status != "done"])
    return projects, due_today, completed, pending

