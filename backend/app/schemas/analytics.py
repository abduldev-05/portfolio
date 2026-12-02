from pydantic import BaseModel
from typing import Optional

class PageViewCreate(BaseModel):
    path: str
    referrer: Optional[str] = None

class StatsResponse(BaseModel):
    total_views: int
    total_contacts: int
    unread_contacts: int
    total_projects: int
    resume_downloads: int
