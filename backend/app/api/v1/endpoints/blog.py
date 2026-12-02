from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.security import verify_admin_token
from app.schemas.blog import BlogCreate, BlogUpdate
from app.services import blog as blog_service
from typing import Optional

router = APIRouter()

@router.get("", response_model=dict)
@router.get("/", response_model=dict)
def get_posts(
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=50),
    tag: Optional[str] = None,
    db: Session = Depends(get_db)
):
    result = blog_service.get_published_posts(db, page, limit, tag)
    return {"success": True, "message": "Success", "data": result['posts'], "meta": result['meta']}

@router.get("/tags", response_model=dict)
def get_tags(db: Session = Depends(get_db)):
    tags = blog_service.get_all_tags(db)
    return {"success": True, "message": "Success", "data": tags}

@router.get("/admin/all", response_model=dict)
def get_all_posts(
    db: Session = Depends(get_db),
    _token: dict = Depends(verify_admin_token),
):
    posts = blog_service.get_all_posts_admin(db)
    return {"success": True, "message": "Success", "data": posts}

@router.get("/slug/{slug}", response_model=dict)
def get_post_by_slug(slug: str, db: Session = Depends(get_db)):
    post = blog_service.get_post_by_slug(db, slug)
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    return {"success": True, "message": "Success", "data": post}

@router.get("/{post_id}", response_model=dict)
def get_post(post_id: str, db: Session = Depends(get_db)):
    post = blog_service.get_post_by_id(db, post_id)
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    return {"success": True, "message": "Success", "data": post}

@router.post("", response_model=dict)
@router.post("/", response_model=dict)
def create_post(
    data: BlogCreate,
    db: Session = Depends(get_db),
    _token: dict = Depends(verify_admin_token),
):
    post, error = blog_service.create_post(db, data)
    if error:
        raise HTTPException(status_code=409, detail=error)
    return {"success": True, "message": "Created", "data": post}

@router.put("/{post_id}", response_model=dict)
def update_post(
    post_id: str,
    data: BlogUpdate,
    db: Session = Depends(get_db),
    _token: dict = Depends(verify_admin_token),
):
    post, error = blog_service.update_post(db, post_id, data)
    if error:
        raise HTTPException(status_code=404, detail=error)
    return {"success": True, "message": "Updated", "data": post}

@router.delete("/{post_id}", response_model=dict)
def delete_post(
    post_id: str,
    db: Session = Depends(get_db),
    _token: dict = Depends(verify_admin_token),
):
    success = blog_service.delete_post(db, post_id)
    if not success:
        raise HTTPException(status_code=404, detail="Post not found")
    return {"success": True, "message": "Deleted", "data": None}
