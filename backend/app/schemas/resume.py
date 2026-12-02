from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class ResumeDownloadCreate(BaseModel):
    referrer: Optional[str] = None

class ResumeStatsResponse(BaseModel):
    total: int
    last7Days: int
