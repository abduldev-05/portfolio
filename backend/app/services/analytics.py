from sqlalchemy.orm import Session
from sqlalchemy import desc, func
from app.models.analytics import PageView
from app.models.contact import Contact
from app.models.project import Project
from app.models.blog import BlogPost
from app.models.resume import ResumeDownload
from datetime import datetime, timedelta, timezone

def track_page_view(db: Session, path: str, referrer: str = None, ip: str = None, user_agent: str = None):
    if not path or path.startswith("/admin"):
        return None
    view = PageView(path=path, referrer=referrer, ip_address=ip, user_agent=user_agent)
    db.add(view)
    db.commit()
    db.refresh(view)
    return view

def get_stats(db: Session):
    seven_days_ago = datetime.now(timezone.utc) - timedelta(days=7)

    total_views = db.query(func.count(PageView.id)).filter(~PageView.path.like("/admin%")).scalar() or 0
    views_last_7 = db.query(func.count(PageView.id)).filter(PageView.created_at >= seven_days_ago, ~PageView.path.like("/admin%")).scalar() or 0
    
    total_contacts = db.query(func.count(Contact.id)).scalar() or 0
    unread_contacts = db.query(func.count(Contact.id)).filter(Contact.status == 'UNREAD').scalar() or 0
    
    total_projects = db.query(func.count(Project.id)).scalar() or 0
    published_projects = db.query(func.count(Project.id)).filter(Project.published == True).scalar() or 0
    
    total_blog_posts = db.query(func.count(BlogPost.id)).scalar() or 0
    published_blog_posts = db.query(func.count(BlogPost.id)).filter(BlogPost.published == True).scalar() or 0
    total_blog_views = db.query(func.sum(BlogPost.views)).scalar() or 0

    resume_downloads = db.query(func.count(ResumeDownload.id)).scalar() or 0
    resume_last_7 = db.query(func.count(ResumeDownload.id)).filter(ResumeDownload.created_at >= seven_days_ago).scalar() or 0

    top_pages_raw = db.query(
        PageView.path,
        func.count(PageView.path).label('count')
    ).filter(~PageView.path.like("/admin%")).group_by(PageView.path).order_by(desc('count')).limit(8).all()

    top_pages = [{'path': row.path, 'views': row.count} for row in top_pages_raw]

    recent_contacts = db.query(Contact).order_by(desc(Contact.created_at)).limit(5).all()

    return {
        'overview': {
            'totalViews': total_views,
            'viewsLast7Days': views_last_7,
            'totalContacts': total_contacts,
            'unreadContacts': unread_contacts,
            'totalProjects': total_projects,
            'publishedProjects': published_projects,
            'totalBlogPosts': total_blog_posts,
            'publishedBlogPosts': published_blog_posts,
            'totalBlogViews': total_blog_views,
            'resumeDownloads': resume_downloads,
            'resumeLast7Days': resume_last_7,
            'total_views': total_views,
            'total_contacts': total_contacts,
            'unread_contacts': unread_contacts,
            'total_projects': total_projects,
            'resume_downloads': resume_downloads,
        },
        'topPages': top_pages,
        'recentContacts': [
            {
                'id': c.id,
                'name': c.name,
                'email': c.email,
                'subject': c.subject,
                'status': c.status,
                'createdAt': c.created_at.isoformat() if c.created_at else None,
                'created_at': c.created_at.isoformat() if c.created_at else None,
            }
            for c in recent_contacts
        ],
    }
