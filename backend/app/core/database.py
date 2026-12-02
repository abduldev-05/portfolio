from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from app.core.config import settings
import logging

logger = logging.getLogger(__name__)

DATABASE_URL = settings.DATABASE_URL

if DATABASE_URL.startswith("postgres://"):
    DATABASE_URL = DATABASE_URL.replace("postgres://", "postgresql://", 1)

is_sqlite = DATABASE_URL.startswith("sqlite") or "username:password@ep-xxx" in DATABASE_URL

if "username:password@ep-xxx" in DATABASE_URL:
    if settings.ENVIRONMENT.lower() == "production":
        logger.critical("FATAL: Placeholder NeonDB URL detected in PRODUCTION environment. Configure a valid DATABASE_URL.")
        raise ValueError("Cannot run in production with placeholder DATABASE_URL.")
    logger.warning("Placeholder NeonDB URL detected in .env. Falling back to local SQLite (dev.db) until real NeonDB credentials are configured.")
    DATABASE_URL = "sqlite:///./dev.db"
    is_sqlite = True

if is_sqlite:
    engine = create_engine(
        DATABASE_URL,
        connect_args={"check_same_thread": False},
    )
else:
    connect_args = {"sslmode": "require"} if "neon.tech" in DATABASE_URL or "sslmode=require" in DATABASE_URL else {}
    engine = create_engine(
        DATABASE_URL,
        pool_pre_ping=True,
        pool_size=5,
        max_overflow=10,
        connect_args=connect_args,
    )

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
