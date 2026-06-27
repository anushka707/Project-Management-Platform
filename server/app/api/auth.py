from fastapi import APIRouter

from app.api.deps import CurrentUser, DbSession
from app.core.security import create_access_token
from app.schemas.user import Token, UserCreate, UserLogin, UserRead, UserUpdate
from app.services.user_service import authenticate_user, create_user, update_user

router = APIRouter(tags=["auth"])


@router.post("/signup", response_model=Token, status_code=201)
def signup(payload: UserCreate, db: DbSession) -> Token:
    user = create_user(db, payload)
    return Token(access_token=create_access_token(user.id), user=user)


@router.post("/login", response_model=Token)
def login(payload: UserLogin, db: DbSession) -> Token:
    user = authenticate_user(db, payload.email, payload.password)
    return Token(access_token=create_access_token(user.id), user=user)


@router.post("/logout")
def logout() -> dict[str, str]:
    return {"message": "Logged out successfully"}


@router.get("/profile", response_model=UserRead)
def profile(current_user: CurrentUser) -> UserRead:
    return current_user


@router.put("/profile", response_model=UserRead)
def update_profile(payload: UserUpdate, db: DbSession, current_user: CurrentUser) -> UserRead:
    return update_user(db, current_user, payload)

