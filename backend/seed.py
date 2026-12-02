import sys
import os
import json
from datetime import datetime

sys.path.append(os.path.dirname(os.path.abspath(__file__)))

if sys.platform == "win32":
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding="utf-8", errors="replace")

from app.core.database import SessionLocal, Base, engine
from app.models.project import Project
from app.models.blog import BlogPost
from app.models.contact import Contact
from app.models.analytics import PageView
from app.models.resume import ResumeDownload

Base.metadata.create_all(bind=engine)

def seed():
    db = SessionLocal()

    try:
        # Check if seed_backup.json exists in root
        backup_path = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "seed_backup.json")
        backup_data = None
        if os.path.exists(backup_path):
            try:
                with open(backup_path, "r", encoding="utf-8") as f:
                    backup_data = json.load(f)
            except Exception as e:
                print(f"Warning: Could not read seed_backup.json: {e}")

        projects_seed = [
            {
                "title": "AR Growth Lab Website",
                "slug": "argrowth-lab-website",
                "description": "Official website for AR Growth Lab showcasing services in web development, data science, and AI.",
                "image_url": "/images/projects/ar-growth-lab.svg",
                "tech": json.dumps(["Next.js", "Tailwind CSS", "TypeScript", "Framer Motion"]),
                "live_url": "https://argrowthlab.com",
                "github_url": "https://github.com/abdulrehman/argrowth-lab",
                "featured": True,
                "order": 1,
                "published": True,
            },
            {
                "title": "Business Analytics Dashboard",
                "slug": "business-analytics-dashboard",
                "description": "Interactive data dashboard visualizing KPIs, sales trends, and customer insights.",
                "image_url": "/images/projects/analytics-dashboard.svg",
                "tech": json.dumps(["Python", "Pandas", "Plotly", "Streamlit", "SQL"]),
                "live_url": None,
                "github_url": "https://github.com/abdulrehman/analytics-dashboard",
                "featured": True,
                "order": 2,
                "published": True,
            },
            {
                "title": "AI Agent Automation System",
                "slug": "ai-agent-automation",
                "description": "Agentic AI workflow automating lead research, email drafting, and CRM data entry.",
                "image_url": "/images/projects/ai-agent-system.svg",
                "tech": json.dumps(["Python", "LangChain", "OpenAI API", "FastAPI"]),
                "live_url": None,
                "github_url": "https://github.com/abdulrehman/ai-agent-system",
                "featured": False,
                "order": 3,
                "published": True,
            },
            {
                "title": "Client E-Commerce Store",
                "slug": "ecommerce-store",
                "description": "Full-stack e-commerce solution with product catalog, cart, checkout flow.",
                "image_url": "/images/projects/ecommerce-store.svg",
                "tech": json.dumps(["Next.js", "Stripe", "PostgreSQL", "Tailwind CSS"]),
                "live_url": None,
                "github_url": "https://github.com/abdulrehman/ecommerce-store",
                "featured": False,
                "order": 4,
                "published": True,
            },
        ]

        default_covers = {
            "argrowth-lab-website": "/images/projects/ar-growth-lab.svg",
            "business-analytics-dashboard": "/images/projects/analytics-dashboard.svg",
            "analytics-dashboard": "/images/projects/analytics-dashboard.svg",
            "ai-agent-automation": "/images/projects/ai-agent-system.svg",
            "ecommerce-store": "/images/projects/ecommerce-store.svg",
        }

        if backup_data and backup_data.get("projects"):
            for p in backup_data["projects"]:
                slug = p.get("slug")
                cover = p.get("imageUrl") or p.get("image_url") or default_covers.get(slug)
                existing = db.query(Project).filter(Project.slug == slug).first()
                if not existing:
                    proj = Project(
                        id=p.get("id"),
                        title=p.get("title"),
                        slug=slug,
                        description=p.get("description"),
                        long_desc=p.get("longDesc") or p.get("long_desc"),
                        image_url=cover,
                        live_url=p.get("liveUrl") or p.get("live_url"),
                        github_url=p.get("githubUrl") or p.get("github_url"),
                        tech=p.get("tech") if isinstance(p.get("tech"), str) else json.dumps(p.get("tech") or []),
                        featured=bool(p.get("featured", False)),
                        order=p.get("order", 0),
                        published=bool(p.get("published", True)),
                    )
                    db.add(proj)
                elif not existing.image_url and cover:
                    existing.image_url = cover
        else:
            for p in projects_seed:
                existing = db.query(Project).filter(Project.slug == p["slug"]).first()
                if not existing:
                    project = Project(**p)
                    db.add(project)
                elif not existing.image_url and p.get("image_url"):
                    existing.image_url = p["image_url"]

        db.commit()
        print("✅ Projects seeded")

        # Seed blog posts from backup if available
        if backup_data and backup_data.get("blog_posts"):
            for b in backup_data["blog_posts"]:
                existing = db.query(BlogPost).filter(BlogPost.slug == b["slug"]).first()
                if not existing:
                    post = BlogPost(
                        id=b.get("id"),
                        title=b.get("title"),
                        slug=b.get("slug"),
                        excerpt=b.get("excerpt"),
                        content=b.get("content", ""),
                        cover_image=b.get("coverImage") or b.get("cover_image"),
                        tags=b.get("tags") if isinstance(b.get("tags"), str) else json.dumps(b.get("tags") or []),
                        published=bool(b.get("published", False)),
                        published_at=datetime.now() if b.get("published") else None,
                        views=b.get("views", 0),
                        read_time=b.get("readTime", 3),
                    )
                    db.add(post)
            db.commit()
            print("✅ Blog posts seeded")

        print("✅ Database seeded successfully")

    except Exception as e:
        print(f"❌ Seed failed: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed()
