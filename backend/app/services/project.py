from sqlalchemy.orm import Session
from sqlalchemy import desc
from app.models.project import Project
from app.schemas.project import ProjectCreate, ProjectUpdate
import json

def parse_project(project: Project) -> dict:
    data = {c.name: getattr(project, c.name) for c in project.__table__.columns}
    try:
        data['tech'] = json.loads(project.tech or '[]')
    except Exception:
        data['tech'] = []

    data['category'] = project.image_public_id or 'Web Development'
    data['longDesc'] = project.long_desc
    data['imageUrl'] = project.image_url
    data['liveUrl'] = project.live_url
    data['githubUrl'] = project.github_url
    data['createdAt'] = project.created_at.isoformat() if project.created_at else None
    data['updatedAt'] = project.updated_at.isoformat() if project.updated_at else None
    return data

def get_all_projects(db: Session, published_only: bool = True):
    query = db.query(Project)
    if published_only:
        query = query.filter(Project.published == True)
    projects = query.order_by(desc(Project.featured), Project.order).all()
    return [parse_project(p) for p in projects]

def get_project_by_slug(db: Session, slug: str):
    project = db.query(Project).filter(Project.slug == slug).first()
    if not project:
        return None
    return parse_project(project)

def get_project_by_id(db: Session, project_id: str):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        return None
    return parse_project(project)

def create_project(db: Session, data: ProjectCreate):
    existing = db.query(Project).filter(Project.slug == data.slug).first()
    if existing:
        return None, "Slug already exists"

    project = Project(
        title=data.title,
        slug=data.slug,
        description=data.description,
        long_desc=data.long_desc,
        image_url=data.image_url,
        image_public_id=data.category or "Web Development",
        live_url=data.live_url,
        github_url=data.github_url,
        tech=json.dumps(data.tech),
        featured=data.featured,
        order=data.order,
        published=data.published,
    )
    db.add(project)
    db.commit()
    db.refresh(project)
    return parse_project(project), None

def update_project(db: Session, project_id: str, data: ProjectUpdate):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        return None, "Project not found"

    update_data = data.model_dump(exclude_unset=True)
    if 'tech' in update_data and update_data['tech'] is not None:
        update_data['tech'] = json.dumps(update_data['tech'])
    if 'category' in update_data and update_data['category'] is not None:
        project.image_public_id = update_data.pop('category')

    for key, value in update_data.items():
        if hasattr(project, key):
            setattr(project, key, value)

    db.commit()
    db.refresh(project)
    return parse_project(project), None

def delete_project(db: Session, project_id: str):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        return False
    db.delete(project)
    db.commit()
    return True

def reorder_projects(db: Session, items: list):
    for item in items:
        p_id = item.get('id') if isinstance(item, dict) else getattr(item, 'id', None)
        p_order = item.get('order') if isinstance(item, dict) else getattr(item, 'order', None)
        if p_id is not None and p_order is not None:
            project = db.query(Project).filter(Project.id == p_id).first()
            if project:
                project.order = p_order
    db.commit()
    return True
