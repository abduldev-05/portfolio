from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional, List, Any
from datetime import datetime, timezone
import json

from app.core.database import get_db
from app.core.security import verify_admin_token
from app.models.settings import SiteSettings, DEFAULT_SITE_SETTINGS

router = APIRouter()


class SiteSettingsUpdate(BaseModel):
    name: Optional[str] = None
    role: Optional[str] = None
    headline: Optional[str] = None
    tagline: Optional[str] = None
    subtitle: Optional[str] = None
    availabilityText: Optional[str] = None
    available: Optional[bool] = None
    degree: Optional[str] = None
    company: Optional[str] = None
    avatarUrl: Optional[str] = None
    resumeUrl: Optional[str] = None
    bioParagraphs: Optional[List[str]] = None
    metrics: Optional[List[Any]] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    whatsapp: Optional[str] = None
    location: Optional[str] = None
    githubUrl: Optional[str] = None
    linkedinUrl: Optional[str] = None
    twitterUrl: Optional[str] = None
    instagramUrl: Optional[str] = None
    websiteUrl: Optional[str] = None
    skills: Optional[List[Any]] = None
    experience: Optional[List[Any]] = None


def ensure_site_settings(db: Session) -> SiteSettings:
    record = db.query(SiteSettings).filter(SiteSettings.id == "singleton").first()
    if not record:
        record = SiteSettings(
            id="singleton",
            name=DEFAULT_SITE_SETTINGS["name"],
            role=DEFAULT_SITE_SETTINGS["role"],
            headline=DEFAULT_SITE_SETTINGS["headline"],
            tagline=DEFAULT_SITE_SETTINGS["tagline"],
            subtitle=DEFAULT_SITE_SETTINGS["subtitle"],
            availability_text=DEFAULT_SITE_SETTINGS["availabilityText"],
            available=DEFAULT_SITE_SETTINGS["available"],
            degree=DEFAULT_SITE_SETTINGS["degree"],
            company=DEFAULT_SITE_SETTINGS["company"],
            avatar_url=DEFAULT_SITE_SETTINGS["avatarUrl"],
            resume_url=DEFAULT_SITE_SETTINGS["resumeUrl"],
            bio_paragraphs=json.dumps(DEFAULT_SITE_SETTINGS["bioParagraphs"]),
            metrics=json.dumps(DEFAULT_SITE_SETTINGS["metrics"]),
            email=DEFAULT_SITE_SETTINGS["email"],
            phone=DEFAULT_SITE_SETTINGS["phone"],
            whatsapp=DEFAULT_SITE_SETTINGS["whatsapp"],
            location=DEFAULT_SITE_SETTINGS["location"],
            github_url=DEFAULT_SITE_SETTINGS["githubUrl"],
            linkedin_url=DEFAULT_SITE_SETTINGS["linkedinUrl"],
            twitter_url=DEFAULT_SITE_SETTINGS["twitterUrl"],
            instagram_url=DEFAULT_SITE_SETTINGS["instagramUrl"],
            website_url=DEFAULT_SITE_SETTINGS["websiteUrl"],
            skills=json.dumps(DEFAULT_SITE_SETTINGS["skills"]),
            experience=json.dumps(DEFAULT_SITE_SETTINGS["experience"]),
        )
        db.add(record)
        db.commit()
        db.refresh(record)
    return record


@router.get("", response_model=dict)
def get_site_settings(db: Session = Depends(get_db)):
    record = ensure_site_settings(db)
    return {
        "success": True,
        "message": "Success",
        "data": record.to_dict(),
    }


@router.put("", response_model=dict)
def update_site_settings(
    payload: SiteSettingsUpdate,
    db: Session = Depends(get_db),
    _token: dict = Depends(verify_admin_token),
):
    record = ensure_site_settings(db)
    data = payload.model_dump(exclude_unset=True)

    field_map = {
        "name": "name",
        "role": "role",
        "headline": "headline",
        "tagline": "tagline",
        "subtitle": "subtitle",
        "availabilityText": "availability_text",
        "available": "available",
        "degree": "degree",
        "company": "company",
        "avatarUrl": "avatar_url",
        "resumeUrl": "resume_url",
        "email": "email",
        "phone": "phone",
        "whatsapp": "whatsapp",
        "location": "location",
        "githubUrl": "github_url",
        "linkedinUrl": "linkedin_url",
        "twitterUrl": "twitter_url",
        "instagramUrl": "instagram_url",
        "websiteUrl": "website_url",
    }

    for key, col in field_map.items():
        if key in data and data[key] is not None:
            setattr(record, col, data[key])

    json_map = {
        "bioParagraphs": "bio_paragraphs",
        "metrics": "metrics",
        "skills": "skills",
        "experience": "experience",
    }

    for key, col in json_map.items():
        if key in data and data[key] is not None:
            setattr(record, col, json.dumps(data[key]))

    record.updated_at = datetime.now(timezone.utc)
    db.commit()
    db.refresh(record)

    return {
        "success": True,
        "message": "Site settings updated successfully",
        "data": record.to_dict(),
    }
