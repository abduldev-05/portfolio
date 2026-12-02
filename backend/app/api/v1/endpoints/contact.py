from fastapi import APIRouter, Depends, Request, HTTPException, BackgroundTasks
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.security import verify_admin_token
from app.core.ip import get_client_ip
from app.schemas.contact import ContactCreate, ContactStatusUpdate
from app.services import contact as contact_service
from slowapi import Limiter

router = APIRouter()
limiter = Limiter(key_func=get_client_ip)

@router.post("", response_model=dict)
@router.post("/", response_model=dict)
@limiter.limit("5/hour")
async def submit_contact(
    request: Request,
    data: ContactCreate,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db)
):
    ip = get_client_ip(request)
    contact = contact_service.create_contact(db, data, ip)
    if not data.honeypot:
        background_tasks.add_task(contact_service.send_contact_emails, data, ip)

    return {
        "success": True,
        "message": "Message sent successfully",
        "data": {
            "id": contact.id,
            "name": contact.name,
            "email": contact.email,
            "subject": contact.subject,
            "status": contact.status,
            "createdAt": contact.created_at.isoformat() if contact.created_at else None,
        }
    }

@router.get("", response_model=dict)
@router.get("/", response_model=dict)
def get_contacts(
    db: Session = Depends(get_db),
    _token: dict = Depends(verify_admin_token),
):
    contacts = contact_service.get_all_contacts(db)
    return {
        "success": True,
        "message": "Success",
        "data": [
            {
                "id": c.id,
                "name": c.name,
                "email": c.email,
                "subject": c.subject,
                "message": c.message,
                "status": c.status,
                "ipAddress": c.ip_address,
                "ip_address": c.ip_address,
                "createdAt": c.created_at.isoformat() if c.created_at else None,
                "created_at": c.created_at.isoformat() if c.created_at else None,
            }
            for c in contacts
        ]
    }

@router.patch("/{contact_id}/read", response_model=dict)
def mark_read(
    contact_id: str,
    db: Session = Depends(get_db),
    _token: dict = Depends(verify_admin_token),
):
    contact = contact_service.update_contact_status(db, contact_id, "READ")
    if not contact:
        raise HTTPException(status_code=404, detail="Contact not found")
    return {"success": True, "message": "Marked as read", "data": {"id": contact.id, "status": contact.status}}

@router.patch("/{contact_id}/status", response_model=dict)
def update_status(
    contact_id: str,
    data: ContactStatusUpdate,
    db: Session = Depends(get_db),
    _token: dict = Depends(verify_admin_token),
):
    contact = contact_service.update_contact_status(db, contact_id, data.status)
    if not contact:
        raise HTTPException(status_code=404, detail="Contact not found")
    return {"success": True, "message": "Status updated", "data": {"id": contact.id, "status": contact.status}}

@router.delete("/{contact_id}", response_model=dict)
def delete_contact(
    contact_id: str,
    db: Session = Depends(get_db),
    _token: dict = Depends(verify_admin_token),
):
    success = contact_service.delete_contact(db, contact_id)
    if not success:
        raise HTTPException(status_code=404, detail="Contact not found")
    return {"success": True, "message": "Deleted successfully", "data": None}
