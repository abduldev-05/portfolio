from fastapi import APIRouter, Depends, Request
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.services import resume as resume_service

router = APIRouter()

@router.post("/track", response_model=dict)
def track_download(request: Request, db: Session = Depends(get_db)):
    ip = request.client.host if request.client else None
    user_agent = request.headers.get("user-agent")
    referrer = request.headers.get("referer")
    total = resume_service.track_download(db, ip=ip, user_agent=user_agent, referrer=referrer)
    return {"success": True, "message": "Download tracked", "data": {"totalDownloads": total, "total": total}}

@router.get("/stats", response_model=dict)
def get_stats(db: Session = Depends(get_db)):
    stats = resume_service.get_stats(db)
    return {"success": True, "message": "Success", "data": stats}
