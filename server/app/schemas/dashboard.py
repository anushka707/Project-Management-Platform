from pydantic import BaseModel

from app.schemas.activity import ActivityRead


class DashboardStats(BaseModel):
    total_projects: int
    tasks_due_today: int
    completed_tasks: int
    pending_tasks: int
    recent_activity: list[ActivityRead]

