import uuid
from datetime import datetime
from sqlalchemy import MetaData, Column, Integer, String, Float, ForeignKey, UUID, TIMESTAMP, Boolean
from database.base import BASE
from fastapi_users_db_sqlalchemy import SQLAlchemyBaseUserTableUUID

metadata = MetaData()

class Role(BASE):
    __tablename__ = "roles"

    id = Column(UUID, primary_key=True)
    name = Column(String, nullable=False)


class User(SQLAlchemyBaseUserTableUUID, BASE):
    __tablename__ = "users"

    id = Column(UUID, primary_key=True, default=uuid.uuid4)
    email = Column(String, nullable=False)
    registered_at = Column(TIMESTAMP, default=datetime.utcnow)
    role_id = Column(UUID, ForeignKey(Role.id))
    hashed_password: str = Column(String(length=1024), nullable=False)
    is_active: bool = Column(Boolean, default=True, nullable=False)
    is_superuser: bool = Column(Boolean, default=False, nullable=False)
    is_verified: bool = Column(Boolean, default=False, nullable=False)


class Page(BASE):
    __tablename__ = "pages"

    id = Column(Integer, primary_key=True)
    name = Column(String, default="")
    address = Column(String, default="")


class KPI(BASE):
    __tablename__ = "kpi"

    id = Column(Integer, primary_key=True)
    page_id = Column(Integer, ForeignKey("pages.id"))
    counter = Column(Integer, default=0)
    time = Column(Float, default=0.0)
