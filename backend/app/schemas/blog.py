from pydantic import BaseModel, Field, ConfigDict, field_validator
from typing import Optional, List, Any
from datetime import datetime

class BlogCreate(BaseModel):
    title: str
    slug: str
    excerpt: str
    content: str
    cover_image: Optional[str] = Field(default=None, alias="coverImage")
    tags: List[str] = []
    read_time: Optional[int] = Field(default=None, alias="readTime")
    published: bool = False

    model_config = ConfigDict(populate_by_name=True, extra="ignore")

    @field_validator("tags", mode="before")
    @classmethod
    def normalize_tags(cls, v: Any) -> List[str]:
        if isinstance(v, str):
            return [item.strip() for item in v.split(",") if item.strip()]
        if isinstance(v, list):
            return [str(item).strip() for item in v if str(item).strip()]
        return []

class BlogUpdate(BaseModel):
    title: Optional[str] = None
    slug: Optional[str] = None
    excerpt: Optional[str] = None
    content: Optional[str] = None
    cover_image: Optional[str] = Field(default=None, alias="coverImage")
    tags: Optional[List[str]] = None
    read_time: Optional[int] = Field(default=None, alias="readTime")
    published: Optional[bool] = None

    model_config = ConfigDict(populate_by_name=True, extra="ignore")

    @field_validator("tags", mode="before")
    @classmethod
    def normalize_tags(cls, v: Any) -> Optional[List[str]]:
        if v is None:
            return None
        if isinstance(v, str):
            return [item.strip() for item in v.split(",") if item.strip()]
        if isinstance(v, list):
            return [str(item).strip() for item in v if str(item).strip()]
        return []

class BlogResponse(BaseModel):
    id: str
    title: str
    slug: str
    excerpt: str
    content: Optional[str] = None
    cover_image: Optional[str] = None
    tags: List[str] = []
    published: bool
    published_at: Optional[datetime] = None
    views: int = 0
    read_time: int = 0
    created_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True, extra="allow")
