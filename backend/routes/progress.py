from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
from database import get_db
from models import User, Module, Progress, Evaluation, ProgressStatus

router = APIRouter(prefix="/progress", tags=["progress"])


class ProgressResponse(BaseModel):
    xp: int
    completed_modules: int
    weak_topics: List[str]
    overall_score: float


class UpdateProgressRequest(BaseModel):
    module_id: int
    status: str
    score: float


class UpdateProgressResponse(BaseModel):
    success: bool
    xp_earned: int


@router.get("/{user_id}", response_model=ProgressResponse)
def get_progress(user_id: int, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # Count completed modules
    completed = (
        db.query(Progress)
        .filter(
            Progress.user_id == user_id,
            Progress.status == ProgressStatus.completed,
        )
        .count()
    )

    # Calculate overall score
    scores = (
        db.query(Progress.score)
        .filter(
            Progress.user_id == user_id,
            Progress.status == ProgressStatus.completed,
        )
        .all()
    )
    overall_score = (
        sum(s[0] for s in scores) / len(scores) if scores else 0.0
    )

    # Find weak topics (modules with score < 60)
    weak_progress = (
        db.query(Progress, Module.topic)
        .join(Module, Progress.module_id == Module.id)
        .filter(
            Progress.user_id == user_id,
            Progress.score < 60,
            Progress.status == ProgressStatus.completed,
        )
        .all()
    )
    weak_topics = list(set([wp[1] for wp in weak_progress]))[:5]

    return ProgressResponse(
        xp=user.xp_points,
        completed_modules=completed,
        weak_topics=weak_topics,
        overall_score=round(overall_score, 1),
    )


@router.post("/update", response_model=UpdateProgressResponse)
def update_progress(
    data: UpdateProgressRequest,
    db: Session = Depends(get_db),
):
    module = db.query(Module).filter(Module.id == data.module_id).first()
    if not module:
        raise HTTPException(status_code=404, detail="Module not found")

    # Parse status
    try:
        status = ProgressStatus(data.status)
    except ValueError:
        status = ProgressStatus.in_progress

    # Find or create progress record
    progress = (
        db.query(Progress)
        .filter(
            Progress.module_id == data.module_id,
        )
        .first()
    )

    xp_earned = 0
    if not progress:
        progress = Progress(
            user_id=module.user_id,
            module_id=data.module_id,
            status=status,
            score=data.score,
            attempts=1,
        )
        db.add(progress)
    else:
        progress.status = status
        progress.score = max(progress.score, data.score)  # Keep best score
        progress.attempts += 1

    if status == ProgressStatus.completed:
        progress.completed_at = datetime.utcnow()
        # Award XP based on score
        xp_earned = int(data.score)
        if module.user_id:
            user = db.query(User).filter(User.id == module.user_id).first()
            if user:
                user.xp_points += xp_earned

    db.commit()
    return UpdateProgressResponse(success=True, xp_earned=xp_earned)
