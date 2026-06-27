from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import Activity, Notification


def record_activity(
    db: Session, *, actor_id: str, action: str, entity_type: str, entity_id: str, detail: str | None = None
) -> Activity:
    activity = Activity(
        actor_id=actor_id,
        action=action,
        entity_type=entity_type,
        entity_id=entity_id,
        detail=detail,
    )
    db.add(activity)
    return activity


def list_activity(db: Session, *, limit: int = 25) -> list[Activity]:
    return list(db.scalars(select(Activity).order_by(Activity.created_at.desc()).limit(limit)))


def list_notifications(db: Session, *, user_id: str) -> list[Notification]:
    return list(
        db.scalars(
            select(Notification)
            .where(Notification.user_id == user_id)
            .order_by(Notification.created_at.desc())
        )
    )

