from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Text, JSON
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .base import Base


class Module(Base):
    __tablename__ = "modules"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    topic = Column(String(255), nullable=False)
    title = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)
    learning_style = Column(String(50), default="visual")
    language = Column(String(10), default="hi")
    content = Column(JSON, default=dict)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="modules")
    slides = relationship("Slide", back_populates="module", order_by="Slide.order_index", cascade="all, delete-orphan")
    progress_records = relationship("Progress", back_populates="module", cascade="all, delete-orphan")
    evaluations = relationship("Evaluation", back_populates="module", cascade="all, delete-orphan")


class Slide(Base):
    __tablename__ = "slides"

    id = Column(Integer, primary_key=True, index=True)
    module_id = Column(Integer, ForeignKey("modules.id"), nullable=False)
    title = Column(String(255), nullable=False)
    content = Column(Text, nullable=False)
    key_points = Column(JSON, default=list)
    order_index = Column(Integer, default=0)

    module = relationship("Module", back_populates="slides")
