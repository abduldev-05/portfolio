from fastapi import APIRouter, Depends, Request
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.schemas.analytics import PageViewCreate
from app.services import analytics as analytics_service

router = APIRouter()

@router.post("/pageview", response_model=dict)
def track_view(data: PageViewCreate, request: Request, db: Session = Depends(get_db)):
    ip = request.client.host if request.client else None
    user_agent = request.headers.get("user-agent")
    analytics_service.track_page_view(db, data.path, data.referrer, ip, user_agent)
    return {"success": True, "message": "View tracked", "data": None}

@router.get("/stats", response_model=dict)
def get_stats(db: Session = Depends(get_db)):
    stats = analytics_service.get_stats(db)
    return {"success": True, "message": "Success", "data": stats}

@router.get("/dashboard", response_model=dict)
def get_dashboard(db: Session = Depends(get_db)):
    stats = analytics_service.get_stats(db)
    return {"success": True, "message": "Success", "data": stats}
