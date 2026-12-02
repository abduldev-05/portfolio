from pydantic import BaseModel, EmailStr, field_validator
from typing import Optional
from datetime import datetime

class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str
    honeypot: Optional[str] = None

    @field_validator('name')
    @classmethod
    def name_must_be_valid(cls, v):
        if len(v.strip()) < 2:
            raise ValueError('Name must be at least 2 characters')
        return v.strip()

    @field_validator('subject')
    @classmethod
    def subject_must_be_valid(cls, v):
        if len(v.strip()) < 5:
            raise ValueError('Subject must be at least 5 characters')
        return v.strip()

    @field_validator('message')
    @classmethod
    def message_must_be_valid(cls, v):
        if len(v.strip()) < 20:
            raise ValueError('Message must be at least 20 characters')
        if len(v) > 2000:
            raise ValueError('Message cannot exceed 2000 characters')
        return v.strip()

    @field_validator('honeypot')
    @classmethod
    def honeypot_must_be_empty(cls, v):
        if v and len(v) > 0:
            raise ValueError('Bot detected')
        return v

class ContactResponse(BaseModel):
    id: str
    name: str
    email: str
    subject: str
    message: str
    status: str
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True

class ContactStatusUpdate(BaseModel):
    status: str
