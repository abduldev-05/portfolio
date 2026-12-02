from sqlalchemy.orm import Session
from sqlalchemy import desc
from app.models.blog import BlogPost
from app.schemas.blog import BlogCreate, BlogUpdate
from datetime import datetime, timezone
import json
import re

def sanitize_html(html_str: str) -> str:
    if not html_str:
        return ""
    clean = re.sub(
        r"<\s*(script|iframe|object|embed|applet|meta|link|style)[^>]*>.*?<\s*/\s*\1\s*>",
        "",
        html_str,
        flags=re.IGNORECASE | re.DOTALL,
    )
    clean = re.sub(
        r"<\s*(script|iframe|object|embed|applet|meta|link|style)[^>]*>",
        "",
        clean,
        flags=re.IGNORECASE,
    )
    clean = re.sub(
        r"\son\w+\s*=\s*(?:'[^']*'|\"[^\"]*\"|[^\s>]+)",
        "",
        clean,
        flags=re.IGNORECASE,
    )
    clean = re.sub(
        r"href\s*=\s*(?:'javascript:[^']*'|\"javascript:[^\"]*\"|javascript:[^\s>]+)",
        'href="#"',
        clean,
        flags=re.IGNORECASE,
    )
    return clean

def calculate_read_time(content: str) -> int:
    words = len(content.replace('<', ' <').split())
    return max(1, round(words / 200))

def parse_post(post: BlogPost, include_content: bool = False) -> dict:
    data = {
        'id': post.id,
        'title': post.title,
        'slug': post.slug,
        'excerpt': post.excerpt,
        'cover_image': post.cover_image,
        'coverImage': post.cover_image,
        'published': post.published,
        'published_at': post.published_at.isoformat() if post.published_at else None,
        'publishedAt': post.published_at.isoformat() if post.published_at else None,
        'views': post.views,
        'read_time': post.read_time,
        'readTime': post.read_time,
        'created_at': post.created_at.isoformat() if post.created_at else None,
        'createdAt': post.created_at.isoformat() if post.created_at else None,
        'updated_at': post.updated_at.isoformat() if post.updated_at else None,
        'updatedAt': post.updated_at.isoformat() if post.updated_at else None,
    }
    try:
        data['tags'] = json.loads(post.tags or '[]')
    except Exception:
        data['tags'] = []
    if include_content:
        data['content'] = post.content
    return data

def get_published_posts(db: Session, page: int = 1, limit: int = 10, tag: str = None):
    query = db.query(BlogPost).filter(BlogPost.published == True)
    if tag:
        query = query.filter(BlogPost.tags.like(f'%"{tag}"%'))

    total = query.count()
    totalPages = max(1, (total + limit - 1) // limit) if total > 0 else 1
    offset = (page - 1) * limit
    posts = (
        query.order_by(desc(BlogPost.published_at), desc(BlogPost.created_at))
        .offset(offset)
        .limit(limit)
        .all()
    )

    return {
        'posts': [parse_post(p) for p in posts],
        'meta': {
            'total': total,
            'page': page,
            'limit': limit,
            'totalPages': totalPages,
            'hasNext': (offset + limit) < total,
            'hasPrev': page > 1,
        }
    }

def get_all_posts_admin(db: Session):
    posts = db.query(BlogPost).order_by(desc(BlogPost.created_at)).all()
    return [parse_post(p) for p in posts]

def get_post_by_slug(db: Session, slug: str):
    post = db.query(BlogPost).filter(BlogPost.slug == slug, BlogPost.published == True).first()
    if not post:
        return None
    post.views += 1
    db.commit()
    return parse_post(post, include_content=True)

def get_post_by_id(db: Session, post_id: str):
    post = db.query(BlogPost).filter(BlogPost.id == post_id).first()
    if not post:
        return None
    return parse_post(post, include_content=True)

def create_post(db: Session, data: BlogCreate):
    existing = db.query(BlogPost).filter(BlogPost.slug == data.slug).first()
    if existing:
        return None, "Slug already exists"

    safe_content = sanitize_html(data.content)
    now = datetime.now(timezone.utc)
    computed_read_time = data.read_time if data.read_time and data.read_time > 0 else calculate_read_time(safe_content)
    post = BlogPost(
        title=data.title,
        slug=data.slug,
        excerpt=data.excerpt,
        content=safe_content,
        cover_image=data.cover_image,
        tags=json.dumps(data.tags),
        published=data.published,
        published_at=now if data.published else None,
        read_time=computed_read_time,
    )
    db.add(post)
    db.commit()
    db.refresh(post)
    return parse_post(post, include_content=True), None

def update_post(db: Session, post_id: str, data: BlogUpdate):
    post = db.query(BlogPost).filter(BlogPost.id == post_id).first()
    if not post:
        return None, "Post not found"

    update_data = data.model_dump(exclude_unset=True)

    if 'tags' in update_data and update_data['tags'] is not None:
        update_data['tags'] = json.dumps(update_data['tags'])

    if 'published' in update_data and update_data['published'] and not post.published_at:
        update_data['published_at'] = datetime.now(timezone.utc)

    if 'content' in update_data and update_data['content'] is not None:
        safe_content = sanitize_html(update_data['content'])
        update_data['content'] = safe_content
        if 'read_time' not in update_data or not update_data['read_time']:
            update_data['read_time'] = calculate_read_time(safe_content)

    for key, value in update_data.items():
        if hasattr(post, key):
            setattr(post, key, value)

    db.commit()
    db.refresh(post)
    return parse_post(post, include_content=True), None

def delete_post(db: Session, post_id: str):
    post = db.query(BlogPost).filter(BlogPost.id == post_id).first()
    if not post:
        return False
    db.delete(post)
    db.commit()
    return True

def get_all_tags(db: Session):
    posts = db.query(BlogPost).filter(BlogPost.published == True).all()
    tag_count = {}
    for post in posts:
        try:
            tags = json.loads(post.tags or '[]')
            for tag in tags:
                tag_count[tag] = tag_count.get(tag, 0) + 1
        except Exception:
            pass
    return [{'tag': k, 'count': v} for k, v in sorted(tag_count.items(), key=lambda x: -x[1])]
