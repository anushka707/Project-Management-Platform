from fastapi import APIRouter

from app.api.deps import CurrentUser, DbSession
from app.schemas.board import BoardCreate, BoardRead
from app.services.board_service import create_board, list_boards

router = APIRouter(prefix="/boards", tags=["boards"])


@router.get("", response_model=list[BoardRead])
def get_boards(db: DbSession, current_user: CurrentUser) -> list[BoardRead]:
    return list_boards(db, current_user.id)


@router.post("", response_model=BoardRead, status_code=201)
def post_board(payload: BoardCreate, db: DbSession, current_user: CurrentUser) -> BoardRead:
    return create_board(db, payload, current_user.id)

