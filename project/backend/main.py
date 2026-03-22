import uuid
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi_users.password import PasswordHelper
from sqlalchemy import select

from database.database import async_session_maker
from models.models import User, Role
from auth.auth import fastapi_users, auth_backend
from contextlib import asynccontextmanager
from schemas.user import UserRead, UserCreate, UserUpdate
from routers.admin_router import router as admin_router
from routers.user_router import router as user_router
from config import ADMIN_EMAIL, ADMIN_PASSWORD


async def create_roles_if_not_exist(roles_list):
    async with async_session_maker() as session:
        for role_name in roles_list:
            query = select(Role).where(Role.name == role_name)
            result = await session.execute(query)
            role = result.scalar_one_or_none()
            if not role:
                session.add(Role(id=uuid.uuid4(), name=role_name))
        await session.commit()

        result = await session.execute(
            select(Role.id).where(Role.name == "admin")
        )
        admin_role_id = result.scalar()

        result = await session.execute(
            select(User).where(User.email == ADMIN_EMAIL)
        )
        if not result.scalar_one_or_none():
            password_helper = PasswordHelper()
            admin = User(
                email=ADMIN_EMAIL,
                hashed_password=password_helper.hash(ADMIN_PASSWORD),
                role_id=admin_role_id,
                is_active=True,
                is_superuser=True,
                is_verified=True
            )
            session.add(admin)

        await session.commit()

@asynccontextmanager
async def lifespan(app: FastAPI):
    await create_roles_if_not_exist(["user", "admin"])
    yield

app = FastAPI(lifespan=lifespan)

origins = [
    "http://localhost:3000",
    "http://192.168.31.67:3000"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(
    fastapi_users.get_auth_router(auth_backend), 
    prefix="/auth/jwt", 
    tags=["auth"]
)

app.include_router(
    fastapi_users.get_register_router(UserRead, UserCreate), 
    prefix="/auth", 
    tags=["auth"]
)

app.include_router(
    fastapi_users.get_reset_password_router(), 
    prefix="/auth", 
    tags=["auth"]
)

app.include_router(
    fastapi_users.get_verify_router(UserRead), 
    prefix="/auth", 
    tags=["auth"]
)

app.include_router(
    fastapi_users.get_users_router(UserRead, UserUpdate), 
    prefix="/users", 
    tags=["users"]
)

app.include_router(admin_router)
app.include_router(user_router)
