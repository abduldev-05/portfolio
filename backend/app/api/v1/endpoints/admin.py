from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.orm import Session
from sqlalchemy import desc
from pydantic import BaseModel
from slowapi import Limiter
from app.core.ip import get_client_ip
from app.core.database import get_db
from app.core.security import verify_admin_token, verify_admin_password, create_access_token
from app.services import analytics as analytics_service
from app.services import project as project_service
from app.services import contact as contact_service
from app.services import blog as blog_service
from app.models.contact import Contact
from app.models.project import Project
from app.models.blog import BlogPost

router = APIRouter()
limiter = Limiter(key_func=get_client_ip)

class AdminLoginRequest(BaseModel):
    password: str

@router.post("/login", response_model=dict)
@limiter.limit("20/minute")
def admin_login(request: Request, body: AdminLoginRequest):
    if not verify_admin_password(body.password.strip()):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
    token = create_access_token(data={"sub": "admin", "role": "admin"})
    return {
        "success": True,
        "message": "Authenticated",
        "access_token": token,
        "data": {
            "access_token": token,
            "token_type": "bearer",
        },
    }

@router.get("/dashboard", response_model=dict)
def get_admin_dashboard(
    db: Session = Depends(get_db),
    _token: dict = Depends(verify_admin_token),
):
    data = analytics_service.get_stats(db)
    return {"success": True, "message": "Success", "data": data}

@router.get("/contacts", response_model=dict)
def get_contacts_overview(
    db: Session = Depends(get_db),
    _token: dict = Depends(verify_admin_token),
):
    contacts = db.query(Contact).order_by(desc(Contact.created_at)).all()
    contacts_data = [
        {
            "id": c.id,
            "name": c.name,
            "email": c.email,
            "subject": c.subject,
            "status": c.status,
            "createdAt": c.created_at.isoformat() if c.created_at else None,
        }
        for c in contacts
    ]
    total = len(contacts)
    unread = sum(1 for c in contacts if c.status == "UNREAD")
    read = sum(1 for c in contacts if c.status == "READ")
    replied = sum(1 for c in contacts if c.status == "REPLIED")
    return {
        "success": True,
        "message": "Success",
        "data": {
            "total": total,
            "unread": unread,
            "read": read,
            "replied": replied,
            "contacts": contacts_data,
        },
    }

@router.get("/projects", response_model=dict)
def get_projects_overview(
    db: Session = Depends(get_db),
    _token: dict = Depends(verify_admin_token),
):
    projects = project_service.get_all_projects(db, published_only=False)
    total = len(projects)
    published = sum(1 for p in projects if p.get("published"))
    featured = sum(1 for p in projects if p.get("featured"))
    return {
        "success": True,
        "message": "Success",
        "data": {
            "total": total,
            "published": published,
            "featured": featured,
            "projects": projects,
        },
    }

@router.get("/blog", response_model=dict)
def get_blog_overview(
    db: Session = Depends(get_db),
    _token: dict = Depends(verify_admin_token),
):
    posts = blog_service.get_all_posts_admin(db)
    total = len(posts)
    published = sum(1 for p in posts if p.get("published"))
    total_views = sum(p.get("views", 0) for p in posts)
    return {
        "success": True,
        "message": "Success",
        "data": {
            "total": total,
            "published": published,
            "drafts": total - published,
            "totalViews": total_views,
            "posts": posts,
        },
    }
