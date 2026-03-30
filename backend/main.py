from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from database import engine
from models.base import Base
import models  # ensure all models are imported before create_all

from routes import auth, modules, evaluation, voice, progress


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Create tables on startup
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title="AI Reiterative Tutor API",
    description="Backend API for the AI-powered adaptive learning platform",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://localhost:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(auth.router)
app.include_router(modules.router)
app.include_router(evaluation.router)
app.include_router(voice.router)
app.include_router(progress.router)


@app.get("/")
def root():
    return {
        "message": "AI Reiterative Tutor API",
        "version": "1.0.0",
        "docs": "/docs",
    }


@app.get("/health")
def health():
    return {"status": "healthy"}
