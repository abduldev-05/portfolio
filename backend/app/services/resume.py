from sqlalchemy.orm import Session
from sqlalchemy import func
from app.models.resume import ResumeDownload
from datetime import datetime, timedelta

def track_download(db: Session, ip: str = None, user_agent: str = None, referrer: str = None):
    download = ResumeDownload(ip_address=ip, user_agent=user_agent, referrer=referrer)
    db.add(download)
    db.commit()
    db.refresh(download)
    total = db.query(func.count(ResumeDownload.id)).scalar() or 0
    return total

def get_stats(db: Session):
    seven_days_ago = datetime.now() - timedelta(days=7)
    total = db.query(func.count(ResumeDownload.id)).scalar() or 0
    last_7 = db.query(func.count(ResumeDownload.id)).filter(
        ResumeDownload.created_at >= seven_days_ago
    ).scalar() or 0
    return {
        "total": total,
        "last7Days": last_7,
        "last_7_days": last_7,
        "totalDownloads": total,
    }
