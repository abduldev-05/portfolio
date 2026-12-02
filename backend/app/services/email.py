import aiosmtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from app.core.config import settings
import logging

logger = logging.getLogger(__name__)

async def send_email(to: str, subject: str, html: str, reply_to: str = None):
    try:
        if not settings.GMAIL_USER or settings.GMAIL_APP_PASSWORD == "your-16-char-app-password":
            logger.warning("Gmail credentials not fully configured, skipping actual SMTP send.")
            return True

        message = MIMEMultipart("alternative")
        message["Subject"] = subject
        message["From"] = f"Argrowth Lab <{settings.GMAIL_USER}>"
        message["To"] = to
        if reply_to:
            message["Reply-To"] = reply_to

        html_part = MIMEText(html, "html")
        message.attach(html_part)

        await aiosmtplib.send(
            message,
            hostname="smtp.gmail.com",
            port=465,
            use_tls=True,
            username=settings.GMAIL_USER,
            password=settings.GMAIL_APP_PASSWORD,
        )

        logger.info(f"Email sent to {to}")
        return True

    except Exception as e:
        logger.error(f"Email failed: {str(e)}")
        return False
