from fastapi import APIRouter

from app.api.deps import CurrentUser, DbSession
from app.schemas.activity import ActivityRead, NotificationRead
from app.schemas.dashboard import DashboardStats
from app.services.activity_service import list_activity, list_notifications
from app.services.task_service import dashboard_counts

router = APIRouter(tags=["activity"])


@router.get("/activity", response_model=list[ActivityRead])
def get_activity(db: DbSession, current_user: CurrentUser) -> list[ActivityRead]:
    return list_activity(db)


@router.get("/notifications", response_model=list[NotificationRead])
def get_notifications(db: DbSession, current_user: CurrentUser) -> list[NotificationRead]:
    return list_notifications(db, user_id=current_user.id)


@router.get("/dashboard", response_model=DashboardStats)
def get_dashboard(db: DbSession, current_user: CurrentUser) -> DashboardStats:
    total_projects, tasks_due_today, completed_tasks, pending_tasks = dashboard_counts(db, current_user.id)
    return DashboardStats(
        total_projects=total_projects,
        tasks_due_today=tasks_due_today,
        completed_tasks=completed_tasks,
        pending_tasks=pending_tasks,
        recent_activity=list_activity(db, limit=8),
    )

