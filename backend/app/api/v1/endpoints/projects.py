from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.security import verify_admin_token
from app.schemas.project import ProjectCreate, ProjectUpdate, ReorderRequest
from app.services import project as project_service

router = APIRouter()

@router.get("", response_model=dict)
@router.get("/", response_model=dict)
def get_projects(admin: bool = False, db: Session = Depends(get_db)):
    projects = project_service.get_all_projects(db, published_only=not admin)
    return {"success": True, "message": "Success", "data": projects}

@router.patch("/reorder", response_model=dict)
def reorder_projects(
    data: ReorderRequest,
    db: Session = Depends(get_db),
    _token: dict = Depends(verify_admin_token),
):
    items = [{"id": item.id, "order": item.order} for item in data.items]
    project_service.reorder_projects(db, items)
    return {"success": True, "message": "Reordered", "data": None}

@router.get("/id/{project_id}", response_model=dict)
def get_project_by_id(project_id: str, db: Session = Depends(get_db)):
    project = project_service.get_project_by_id(db, project_id)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return {"success": True, "message": "Success", "data": project}

@router.get("/{slug}", response_model=dict)
def get_project(slug: str, db: Session = Depends(get_db)):
    project = project_service.get_project_by_slug(db, slug)
    if not project:
        project = project_service.get_project_by_id(db, slug)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return {"success": True, "message": "Success", "data": project}

@router.post("", response_model=dict)
@router.post("/", response_model=dict)
def create_project(
    data: ProjectCreate,
    db: Session = Depends(get_db),
    _token: dict = Depends(verify_admin_token),
):
    project, error = project_service.create_project(db, data)
    if error:
        raise HTTPException(status_code=409, detail=error)
    return {"success": True, "message": "Created", "data": project}

@router.put("/{project_id}", response_model=dict)
def update_project(
    project_id: str,
    data: ProjectUpdate,
    db: Session = Depends(get_db),
    _token: dict = Depends(verify_admin_token),
):
    project, error = project_service.update_project(db, project_id, data)
    if error:
        raise HTTPException(status_code=404, detail=error)
    return {"success": True, "message": "Updated", "data": project}

@router.delete("/{project_id}", response_model=dict)
def delete_project(
    project_id: str,
    db: Session = Depends(get_db),
    _token: dict = Depends(verify_admin_token),
):
    success = project_service.delete_project(db, project_id)
    if not success:
        raise HTTPException(status_code=404, detail="Project not found")
    return {"success": True, "message": "Deleted", "data": None}
