from fastapi import APIRouter
from app.api.v1.endpoints import contact, projects, blog, analytics, resume, admin, settings

api_router = APIRouter()

api_router.include_router(contact.router, prefix="/contact", tags=["Contact"])
api_router.include_router(projects.router, prefix="/projects", tags=["Projects"])
api_router.include_router(blog.router, prefix="/blog", tags=["Blog"])
api_router.include_router(analytics.router, prefix="/analytics", tags=["Analytics"])
api_router.include_router(resume.router, prefix="/resume", tags=["Resume"])
api_router.include_router(admin.router, prefix="/admin", tags=["Admin"])
api_router.include_router(settings.router, prefix="/settings", tags=["Settings"])
