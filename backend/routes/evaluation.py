from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional, Literal
from database import get_db
from models import Module, Evaluation
from services import ai_service

router = APIRouter(prefix="/evaluate", tags=["evaluation"])


class AnswerRequest(BaseModel):
    question: str
    user_answer: str
    module_id: int


class AnswerResponse(BaseModel):
    correct: bool
    score: float
    explanation: str
    next_action: Literal["next_module", "reteach"]


class ReteachRequest(BaseModel):
    module_id: int
    weak_concept: str


class ReteachResponse(BaseModel):
    content: str


@router.post("/answer", response_model=AnswerResponse)
async def evaluate_answer(
    data: AnswerRequest,
    db: Session = Depends(get_db),
    x_openai_key: Optional[str] = Header(None, alias="X-OpenAI-Key"),
):
    module = db.query(Module).filter(Module.id == data.module_id).first()
    if not module:
        raise HTTPException(status_code=404, detail="Module not found")

    # Build context from module slides
    context = f"Module: {module.title}. "
    if module.slides:
        context += " ".join(
            [f"{s.title}: {s.content[:200]}" for s in module.slides[:2]]
        )

    try:
        result = await ai_service.evaluate_answer(
            question=data.question,
            user_answer=data.user_answer,
            module_context=context,
            openai_key=x_openai_key,
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

    # Store evaluation record
    evaluation = Evaluation(
        module_id=data.module_id,
        question=data.question,
        user_answer=data.user_answer,
        is_correct=result.get("correct", False),
        confidence_score=result.get("score", 0) / 100,
    )
    db.add(evaluation)
    db.commit()

    score = float(result.get("score", 0))
    correct = bool(result.get("correct", False))
    next_action = "next_module" if score >= 60 else "reteach"

    return AnswerResponse(
        correct=correct,
        score=score,
        explanation=result.get("explanation", ""),
        next_action=next_action,
    )


@router.post("/reteach", response_model=ReteachResponse)
async def reteach(
    data: ReteachRequest,
    db: Session = Depends(get_db),
    x_openai_key: Optional[str] = Header(None, alias="X-OpenAI-Key"),
):
    module = db.query(Module).filter(Module.id == data.module_id).first()
    if not module:
        raise HTTPException(status_code=404, detail="Module not found")

    try:
        content = await ai_service.generate_reteach_content(
            weak_concept=data.weak_concept,
            module_title=module.title,
            openai_key=x_openai_key,
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

    return ReteachResponse(content=content)
