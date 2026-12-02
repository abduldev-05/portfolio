import sys

if sys.platform == "win32" and "pytest" not in sys.modules:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    if hasattr(sys.stderr, "reconfigure"):
        sys.stderr.reconfigure(encoding="utf-8", errors="replace")

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from contextlib import asynccontextmanager
from app.api.v1 import api_router
from app.core.config import settings
from app.core.database import Base, engine, SessionLocal
import app.models
from app.api.v1.endpoints.settings import ensure_site_settings
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from app.core.ip import get_client_ip
import logging

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s"
)
logger = logging.getLogger(__name__)

@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Starting up...")
    try:
        Base.metadata.create_all(bind=engine)
        db = SessionLocal()
        try:
            ensure_site_settings(db)
        finally:
            db.close()
        logger.info("Database tables verified/created and site settings seeded")
    except Exception as e:
        logger.error(f"Database initialization warning: {e}")
    logger.info(f"Server running on port {settings.PORT}")
    logger.info(f"API docs: http://localhost:{settings.PORT}/docs")
    yield
    logger.info("Shutting down...")

limiter = Limiter(key_func=get_client_ip)

app = FastAPI(
    title="Argrowth Lab Portfolio API",
    description="Backend API for Abdul Rehman's portfolio — Argrowth Lab",
    version="2.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan,
)

app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

@app.middleware("http")
async def add_security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    response.headers["Strict-Transport-Security"] = "max-age=63072000; includeSubDomains"
    return response

cors_origins = [
    settings.FRONTEND_URL,
    "http://localhost:3000",
    "http://localhost:3001",
    "http://127.0.0.1:3000",
    "https://abdulrehman.dev",
    "https://argrowthlab.com",
]
cors_origins = list(dict.fromkeys(cors_origins))

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_origin_regex=r"https://.*\.vercel\.app",
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "message": "Argrowth Lab Portfolio API is running",
        "version": "2.0.0",
        "environment": settings.ENVIRONMENT,
    }

@app.get("/")
async def root():
    return {
        "message": "Welcome to Argrowth Lab Portfolio API",
        "version": "2.0.0",
        "health": "/health",
        "docs": "/docs",
        "endpoints": {
            "contact": "/api/v1/contact",
            "projects": "/api/v1/projects",
            "blog": "/api/v1/blog",
            "analytics": "/api/v1/analytics",
            "resume": "/api/v1/resume",
            "admin": "/api/v1/admin",
        }
    }

app.include_router(api_router, prefix="/api/v1")
