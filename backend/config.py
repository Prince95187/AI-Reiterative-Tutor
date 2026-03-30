from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    DATABASE_URL: str = "postgresql://user:password@localhost:5432/art_db"
    SECRET_KEY: str = "change-me-in-production-256-bit-secret"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 10080  # 7 days

    # Fallback API keys
    OPENAI_API_KEY: Optional[str] = None
    GOOGLE_TRANSLATE_KEY: Optional[str] = None
    ELEVENLABS_API_KEY: Optional[str] = None

    class Config:
        env_file = ".env"
        extra = "ignore"


settings = Settings()
