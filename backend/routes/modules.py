from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional, List
from database import get_db
from models import Module, Slide, User
from services import ai_service
from routes.auth import get_current_user

router = APIRouter(prefix="/modules", tags=["modules"])


class GenerateRequest(BaseModel):
    topic: str
    language: str = "hi"
    learning_style: str = "visual"
    user_id: Optional[int] = None


class SlideResponse(BaseModel):
    id: Optional[int]
    title: str
    content: str
    key_points: List[str]
    order_index: int

    model_config = {"from_attributes": True}


class EvalQuestionResponse(BaseModel):
    question: str
    options: Optional[List[str]]
    correct_answer: str
    explanation: str


class ModuleResponse(BaseModel):
    id: int
    topic: str
    title: str
    description: Optional[str]
    learning_style: str
    language: str
    slides: List[SlideResponse]
    evaluation_questions: List[EvalQuestionResponse]
    created_at: str

    model_config = {"from_attributes": True}


class GenerateResponse(BaseModel):
    modules: List[ModuleResponse]


def _module_to_response(module: Module) -> ModuleResponse:
    slides = [
        SlideResponse(
            id=s.id,
            title=s.title,
            content=s.content,
            key_points=s.key_points or [],
            order_index=s.order_index,
        )
        for s in (module.slides or [])
    ]
    eval_qs = []
    content = module.content or {}
    for q in content.get("evaluation_questions", []):
        eval_qs.append(
            EvalQuestionResponse(
                question=q.get("question", ""),
                options=q.get("options"),
                correct_answer=q.get("correct_answer", ""),
                explanation=q.get("explanation", ""),
            )
        )
    return ModuleResponse(
        id=module.id,
        topic=module.topic,
        title=module.title,
        description=module.description,
        learning_style=module.learning_style,
        language=module.language,
        slides=slides,
        evaluation_questions=eval_qs,
        created_at=str(module.created_at),
    )


@router.post("/generate", response_model=GenerateResponse)
async def generate_modules(
    data: GenerateRequest,
    db: Session = Depends(get_db),
    x_openai_key: Optional[str] = Header(None, alias="X-OpenAI-Key"),
    x_google_key: Optional[str] = Header(None, alias="X-Google-Key"),
):
    try:
        raw_modules = await ai_service.generate_modules(
            topic=data.topic,
            language=data.language,
            learning_style=data.learning_style,
            openai_key=x_openai_key,
            google_key=x_google_key,
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI generation failed: {str(e)}")

    saved_modules = []
    for raw in raw_modules:
        module = Module(
            user_id=data.user_id,
            topic=data.topic,
            title=raw.get("title", data.topic),
            description=raw.get("description", ""),
            learning_style=data.learning_style,
            language=data.language,
            content={"evaluation_questions": raw.get("evaluation_questions", [])},
        )
        db.add(module)
        db.flush()

        for i, slide_data in enumerate(raw.get("slides", [])):
            slide = Slide(
                module_id=module.id,
                title=slide_data.get("title", f"Slide {i+1}"),
                content=slide_data.get("content", ""),
                key_points=slide_data.get("key_points", []),
                order_index=i,
            )
            db.add(slide)

        saved_modules.append(module)

    db.commit()
    for m in saved_modules:
        db.refresh(m)

    return GenerateResponse(modules=[_module_to_response(m) for m in saved_modules])


@router.get("/{user_id}", response_model=List[ModuleResponse])
def list_user_modules(user_id: int, db: Session = Depends(get_db)):
    modules = db.query(Module).filter(Module.user_id == user_id).order_by(Module.created_at.desc()).all()
    return [_module_to_response(m) for m in modules]


@router.get("/detail/{module_id}", response_model=ModuleResponse)
def get_module_detail(module_id: int, db: Session = Depends(get_db)):
    module = db.query(Module).filter(Module.id == module_id).first()
    if not module:
        raise HTTPException(status_code=404, detail="Module not found")
    return _module_to_response(module)
