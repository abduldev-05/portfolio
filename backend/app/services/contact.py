from sqlalchemy.orm import Session
from sqlalchemy import desc
from app.models.contact import Contact
from app.schemas.contact import ContactCreate
from app.services.email import send_email
from app.core.config import settings
from datetime import datetime, timezone
import html
import logging
from typing import Optional

logger = logging.getLogger(__name__)

def clean_header_value(val: str) -> str:
    return val.replace("\r", " ").replace("\n", " ").strip()

def create_contact(db: Session, data: ContactCreate, ip_address: Optional[str] = None) -> Contact:
    if data.honeypot:
        logger.warning(f"Bot submission blocked from IP: {ip_address}")
        return Contact(
            id="bot",
            name=data.name,
            email=data.email,
            subject=data.subject,
            message=data.message,
            status="UNREAD",
        )

    contact = Contact(
        name=data.name,
        email=data.email,
        subject=data.subject,
        message=data.message,
        ip_address=ip_address,
        status="UNREAD",
    )
    db.add(contact)
    db.commit()
    db.refresh(contact)
    return contact

async def send_contact_emails(data: ContactCreate, ip_address: Optional[str] = None):
    clean_name = clean_header_value(data.name)
    clean_subject = clean_header_value(data.subject)
    safe_name = html.escape(clean_name)
    safe_email = html.escape(clean_header_value(data.email))
    safe_subject = html.escape(clean_subject)
    safe_message = html.escape(data.message).replace("\n", "<br/>")

    first_name = safe_name.split()[0] if safe_name.split() else "there"
    submitted_at = datetime.now(timezone.utc).strftime("%B %d, %Y at %I:%M %p UTC")

    admin_html = f"""
    <!DOCTYPE html>
    <html>
    <head><style>
      body {{ font-family: Arial, sans-serif; background: #08171E; margin: 0; padding: 20px; }}
      .card {{ max-width: 580px; margin: 0 auto; background: #042B44; border-radius: 16px; overflow: hidden; border: 1px solid rgba(113,183,213,0.25); }}
      .header {{ background: linear-gradient(135deg, #08171E, #042B44); padding: 32px; }}
      .logo {{ color: #71B7D5; font-size: 20px; font-weight: 800; }}
      .badge {{ background: #F4F9FC; color: #08171E; font-size: 10px; font-weight: 700; padding: 4px 12px; border-radius: 100px; display: inline-block; margin-top: 8px; letter-spacing: 1px; text-transform: uppercase; }}
      .body {{ padding: 32px; }}
      .label {{ color: #71B7D5; font-size: 10px; text-transform: uppercase; letter-spacing: 2px; font-family: monospace; margin-bottom: 6px; }}
      .value {{ color: #F4F9FC; font-size: 15px; margin-bottom: 20px; }}
      .message-box {{ background: rgba(9,107,144,0.18); border-left: 3px solid #71B7D5; border-radius: 0 8px 8px 0; padding: 16px; margin-top: 8px; }}
      .message-box p {{ color: #B8D8E8; font-size: 14px; line-height: 1.7; margin: 0; }}
      .reply-btn {{ display: block; text-align: center; margin: 24px 0 0; }}
      .reply-btn a {{ background: #F4F9FC; color: #08171E; font-weight: 700; font-size: 13px; padding: 12px 32px; border-radius: 100px; text-decoration: none; display: inline-block; }}
      .footer {{ background: #08171E; padding: 20px 32px; text-align: center; }}
      .footer p {{ color: #7FA8BE; font-size: 11px; margin: 4px 0; font-family: monospace; }}
    </style></head>
    <body>
      <div class="card">
        <div class="header">
          <div class="logo">Argrowth Lab</div>
          <div class="badge">New Message</div>
        </div>
        <div class="body">
          <div class="label">From</div>
          <div class="value">{safe_name}</div>
          <div class="label">Email</div>
          <div class="value"><a href="mailto:{safe_email}" style="color:#71B7D5;text-decoration:none">{safe_email}</a></div>
          <div class="label">Subject</div>
          <div class="value">{safe_subject}</div>
          <div class="label">Message</div>
          <div class="message-box"><p>{safe_message}</p></div>
          <div class="reply-btn">
            <a href="mailto:{safe_email}?subject=Re: {safe_subject}">Reply to {first_name} &rarr;</a>
          </div>
        </div>
        <div class="footer">
          <p>Received: {submitted_at}</p>
          <p>IP: {html.escape(ip_address or 'unknown')}</p>
        </div>
      </div>
    </body>
    </html>
    """

    auto_reply_html = f"""
    <!DOCTYPE html>
    <html>
    <head><style>
      body {{ font-family: Arial, sans-serif; background: #08171E; margin: 0; padding: 20px; }}
      .card {{ max-width: 580px; margin: 0 auto; background: #042B44; border-radius: 16px; overflow: hidden; border: 1px solid rgba(113,183,213,0.25); }}
      .header {{ background: linear-gradient(135deg, #08171E, #042B44); padding: 32px; text-align: center; }}
      .logo {{ color: #71B7D5; font-size: 22px; font-weight: 800; }}
      .tagline {{ color: #B8D8E8; font-size: 12px; margin-top: 6px; font-family: monospace; }}
      .body {{ padding: 36px 32px; }}
      .body p {{ color: #B8D8E8; font-size: 15px; line-height: 1.75; margin-bottom: 16px; }}
      .highlight {{ color: #F4F9FC; font-weight: 600; }}
      .quote-box {{ background: rgba(9,107,144,0.18); border-left: 3px solid #71B7D5; border-radius: 0 8px 8px 0; padding: 16px 20px; margin: 20px 0; }}
      .quote-label {{ color: #71B7D5; font-size: 10px; text-transform: uppercase; letter-spacing: 2px; font-family: monospace; margin-bottom: 8px; }}
      .quote-msg {{ color: #B8D8E8; font-size: 14px; line-height: 1.65; margin: 0; }}
      .cta {{ text-align: center; margin: 28px 0; }}
      .cta a {{ display: inline-block; background: #F4F9FC; color: #08171E; font-weight: 700; font-size: 13px; padding: 13px 32px; border-radius: 100px; text-decoration: none; }}
      .footer {{ background: #08171E; padding: 20px 32px; text-align: center; border-top: 1px solid rgba(113,183,213,0.15); }}
      .footer p {{ color: #7FA8BE; font-size: 11px; margin: 4px 0; }}
    </style></head>
    <body>
      <div class="card">
        <div class="header">
          <div class="logo">Argrowth Lab</div>
          <div class="tagline">Web Development &middot; Data Science &middot; Agentic AI</div>
        </div>
        <div class="body">
          <p>Hi <span class="highlight">{first_name}</span>,</p>
          <p>Thanks for reaching out! I have received your message and will get back to you within <span class="highlight">24-48 hours</span>.</p>
          <p>Here is a copy of what you sent:</p>
          <div class="quote-box">
            <div class="quote-label">Your Message</div>
            <p class="quote-msg"><strong>{safe_subject}</strong><br/><br/>{safe_message}</p>
          </div>
          <div class="cta"><a href="https://abdulrehman.dev">Visit Portfolio &rarr;</a></div>
          <p>Talk soon,<br/><span class="highlight">Abdul Rehman</span><br/>Founder, Argrowth Lab</p>
        </div>
        <div class="footer">
          <p>&copy; 2026 Argrowth Lab &middot; Pakistan &middot; Remote-first</p>
          <p>You received this because you submitted the contact form.</p>
        </div>
      </div>
    </body>
    </html>
    """

    try:
        await send_email(
            to=settings.ADMIN_EMAIL,
            subject=f"📬 New message from {clean_name}: {clean_subject}",
            html=admin_html,
            reply_to=clean_header_value(data.email),
        )
    except Exception as e:
        logger.error(f"Failed to send admin contact email: {e}")

    try:
        await send_email(
            to=clean_header_value(data.email),
            subject=f"Thanks for reaching out, {first_name}! I will be in touch soon 👋",
            html=auto_reply_html,
            reply_to=settings.GMAIL_USER,
        )
    except Exception as e:
        logger.error(f"Failed to send client auto-reply email: {e}")

def get_all_contacts(db: Session):
    return db.query(Contact).order_by(desc(Contact.created_at)).all()

def get_contact_by_id(db: Session, contact_id: str):
    return db.query(Contact).filter(Contact.id == contact_id).first()

def update_contact_status(db: Session, contact_id: str, status: str):
    contact = db.query(Contact).filter(Contact.id == contact_id).first()
    if not contact:
        return None
    contact.status = status
    if status == "REPLIED":
        contact.replied_at = datetime.now(timezone.utc)
    db.commit()
    db.refresh(contact)
    return contact

def delete_contact(db: Session, contact_id: str):
    contact = db.query(Contact).filter(Contact.id == contact_id).first()
    if not contact:
        return False
    db.delete(contact)
    db.commit()
    return True
