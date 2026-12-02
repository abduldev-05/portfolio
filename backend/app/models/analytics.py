from sqlalchemy import Column, String, DateTime
from sqlalchemy.sql import func
import uuid
from datetime import datetime, timezone
from app.core.database import Base

class PageView(Base):
    __tablename__ = "page_views"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    path = Column(String(500), nullable=False, index=True)
    referrer = Column(String(500), nullable=True)
    ip_address = Column(String(50), nullable=True)
    user_agent = Column(String(500), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), default=lambda: datetime.now(timezone.utc), index=True)
