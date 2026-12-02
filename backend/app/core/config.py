import os
from pydantic_settings import BaseSettings
from functools import lru_cache
from typing import Optional

BACKEND_ENV_FILE = os.path.join(
    os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),
    ".env",
)

class Settings(BaseSettings):
    DATABASE_URL: str = "postgresql://username:password@ep-xxx.eu-central-1.aws.neon.tech/neondb?sslmode=require"
    FRONTEND_URL: str = "http://localhost:3000"
    PORT: int = 5000
    ENVIRONMENT: str = "development"
    SECRET_KEY: str = "your-secret-key-minimum-32-characters-long"
    ADMIN_EMAIL: str = "officialargrowthlab@gmail.com"
    GMAIL_USER: str = "officialargrowthlab@gmail.com"
    GMAIL_APP_PASSWORD: str = "your-16-char-app-password"
    ADMIN_PASSWORD: str = ""

    class Config:
        env_file = BACKEND_ENV_FILE
        case_sensitive = True
        extra = "ignore"

@lru_cache()
def get_settings() -> Settings:
    return Settings()

settings = get_settings()
