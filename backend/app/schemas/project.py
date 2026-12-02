from pydantic import BaseModel, Field, ConfigDict, field_validator
from typing import Optional, List, Any
from datetime import datetime

class ProjectCreate(BaseModel):
    title: str
    slug: str
    description: str
    category: Optional[str] = "Web Development"
    long_desc: Optional[str] = Field(default=None, alias="longDesc")
    image_url: Optional[str] = Field(default=None, alias="imageUrl")
    live_url: Optional[str] = Field(default=None, alias="liveUrl")
    github_url: Optional[str] = Field(default=None, alias="githubUrl")
    tech: List[str] = []
    featured: bool = False
    order: int = 0
    published: bool = True

    model_config = ConfigDict(populate_by_name=True, extra="ignore")

    @field_validator("tech", mode="before")
    @classmethod
    def normalize_tech(cls, v: Any) -> List[str]:
        if isinstance(v, str):
            return [item.strip() for item in v.split(",") if item.strip()]
        if isinstance(v, list):
            return [str(item).strip() for item in v if str(item).strip()]
        return []

class ProjectUpdate(BaseModel):
    title: Optional[str] = None
    slug: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    long_desc: Optional[str] = Field(default=None, alias="longDesc")
    image_url: Optional[str] = Field(default=None, alias="imageUrl")
    live_url: Optional[str] = Field(default=None, alias="liveUrl")
    github_url: Optional[str] = Field(default=None, alias="githubUrl")
    tech: Optional[List[str]] = None
    featured: Optional[bool] = None
    order: Optional[int] = None
    published: Optional[bool] = None

    model_config = ConfigDict(populate_by_name=True, extra="ignore")

    @field_validator("tech", mode="before")
    @classmethod
    def normalize_tech(cls, v: Any) -> Optional[List[str]]:
        if v is None:
            return None
        if isinstance(v, str):
            return [item.strip() for item in v.split(",") if item.strip()]
        if isinstance(v, list):
            return [str(item).strip() for item in v if str(item).strip()]
        return []

class ProjectResponse(BaseModel):
    id: str
    title: str
    slug: str
    description: str
    long_desc: Optional[str] = None
    image_url: Optional[str] = None
    live_url: Optional[str] = None
    github_url: Optional[str] = None
    tech: List[str] = []
    featured: bool
    order: int
    published: bool
    created_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True, extra="allow")

class ReorderItem(BaseModel):
    id: str
    order: int

class ReorderRequest(BaseModel):
    items: List[ReorderItem]
