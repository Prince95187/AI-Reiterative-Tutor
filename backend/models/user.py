from sqlalchemy import Column, Integer, String, DateTime, JSON
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .base import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(255), unique=True, nullable=False, index=True)
    hashed_password = Column(String(255), nullable=False)
    age = Column(Integer, nullable=True)
    language = Column(String(10), default="hi")
    interests = Column(JSON, default=list)
    xp_points = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    modules = relationship("Module", back_populates="user", lazy="dynamic")
    progress_records = relationship("Progress", back_populates="user", lazy="dynamic")
