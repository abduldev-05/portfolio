from sqlalchemy import Column, String, Boolean, DateTime, Text
from sqlalchemy.sql import func
from datetime import datetime, timezone
import json
from app.core.database import Base

DEFAULT_SITE_SETTINGS = {
    "id": "singleton",
    "name": "Abdul Rehman",
    "role": "Full-Stack & AI Systems Engineer",
    "headline": "Hi, I'm Abdul Rehman",
    "tagline": "Engineering at the intersection of web performance, data intelligence, & agentic autonomy.",
    "subtitle": "BSCS (5th Semester) undergraduate in Karachi, Pakistan & Founder of AR Growth Lab. Specialized in Full-Stack Web Development, Agentic AI (GIAIC), and Data Science solutions.",
    "availabilityText": "Available for Full-Stack & AI Engineering",
    "available": True,
    "degree": "BSCS — 5th Semester",
    "company": "AR Growth Lab",
    "avatarUrl": "/images/profile.jpg",
    "resumeUrl": "/cv.pdf",
    "bioParagraphs": [
        "I am a 5th-semester Bachelor of Science in Computer Science (BSCS) undergraduate based in Karachi, Pakistan, and founder of AR Growth Lab. Having completed specialized certifications in Agentic AI from GIAIC and comprehensive Data Science, I engineer high-performance web systems, predictive analytics pipelines, and autonomous multi-agent architectures for ambitious ventures.",
        "Whether designing sub-second SSR applications with Next.js, modeling exploratory analytics engines in Python and SQL, or orchestrating LangChain multi-agent workflows, every solution is built for long-term scalability, bulletproof reliability, and measurable commercial impact."
    ],
    "metrics": [
        {"label": "Semester BSCS", "value": "5th Sem", "sub": "BSCS · Karachi", "numericValue": 5, "suffix": "th"},
        {"label": "Core Domains", "value": "3+", "sub": "Web · AI · Data", "numericValue": 3, "suffix": ""},
        {"label": "Direct SLA", "value": "< 24h", "sub": "Founder Response", "numericValue": 24, "suffix": "h"},
        {"label": "Production Shipped", "value": "100%", "sub": "Client Delivery", "numericValue": 100, "suffix": "%"}
    ],
    "email": "officialargrowthlab@gmail.com",
    "phone": "+92 349 8295647",
    "whatsapp": "https://wa.me/923498295647",
    "location": "Karachi, Pakistan",
    "githubUrl": "https://github.com/abdulrehman",
    "linkedinUrl": "https://linkedin.com/in/abdulrehman",
    "twitterUrl": "https://twitter.com/abdulrehman_dev",
    "instagramUrl": "https://instagram.com/argrowthlab",
    "websiteUrl": "https://argrowthlab.com",
    "skills": [
        {
            "label": "Web Development",
            "tag": "Full-Stack & Interfaces",
            "description": "High-performance SSR applications, responsive design systems, and spatial 3D interactions.",
            "skills": ["React.js", "Next.js 16", "TypeScript", "Tailwind CSS", "Three.js", "GSAP 3D", "Node.js", "FastAPI"]
        },
        {
            "label": "Data Science",
            "tag": "Certified · Analytics & Pipelines",
            "description": "Predictive modeling, automated data pipelines, statistical analysis, and interactive dashboards.",
            "skills": ["Python", "Pandas", "NumPy", "Matplotlib", "Machine Learning", "SQL & PostgreSQL", "Data Visualization"]
        },
        {
            "label": "Agentic AI",
            "tag": "GIAIC Certified · Autonomous Systems",
            "description": "Multi-agent architectures, tool calling, retrieval-augmented generation, and automated workflows.",
            "skills": ["Agentic AI (GIAIC)", "LangChain", "OpenAI API", "AI Agents", "Prompt Engineering", "FastAPI", "RAG Systems"]
        },
        {
            "label": "Tools & Platforms",
            "tag": "Cloud & Infrastructure",
            "description": "Production infrastructure, continuous deployment, version control, and containerization.",
            "skills": ["Git & GitHub", "PostgreSQL", "Docker", "Vercel", "Figma", "VS Code"]
        }
    ],
    "experience": [
        {
            "id": "01",
            "period": "2024 — Present",
            "company": "AR Growth Lab",
            "role": "Founder & Lead Full-Stack / AI Systems Engineer",
            "type": "Founding Practice · Karachi, PK",
            "badge": "Active · Client Shipped",
            "slug": "ar-growth-lab",
            "description": "Founded AR Growth Lab in Karachi, Pakistan, delivering high-velocity full-stack web platforms, predictive data pipelines, and production autonomous agent workflows for high-growth ventures.",
            "bullets": [
                "Engineered production Next.js and FastAPI web applications with sub-second performance",
                "Architected autonomous multi-agent systems automating lead discovery, triage, and workflows",
                "Built predictive data dashboards turning messy databases into executive business intelligence",
                "Managed end-to-end client systems engineering from architectural discovery to production release"
            ],
            "tech": ["Next.js", "TypeScript", "FastAPI", "Python", "LangChain", "PostgreSQL", "Tailwind CSS"]
        },
        {
            "id": "02",
            "period": "2024",
            "company": "Governor Sindh Initiative (GIAIC)",
            "role": "Agentic AI Specialist",
            "type": "Completed Certification · Karachi, PK",
            "badge": "Certified · Completed",
            "slug": "agentic-ai-giaic",
            "description": "Completed specialized Agentic AI certification from the Governor Sindh Initiative for Artificial Intelligence, Web 3.0 & Metaverse (GIAIC). Focused on autonomous agents, multi-agent frameworks, tool execution, and production LLM orchestration.",
            "bullets": [
                "Architected autonomous multi-agent pipelines with LangChain and LangGraph for complex task execution",
                "Built agentic workflows with structured function calling, vector memory retrieval, and dynamic decision trees",
                "Engineered resilient FastAPI backend endpoints interfacing with modern LLM inference APIs",
                "Designed automated agent systems capable of iterative research, planning, and goal attainment"
            ],
            "tech": ["Agentic AI", "LangChain", "OpenAI API", "FastAPI", "Python", "Vector DBs"]
        },
        {
            "id": "03",
            "period": "2023 — 2024",
            "company": "Data Science Specialization",
            "role": "Data Science & Machine Learning Engineer",
            "type": "Completed Program",
            "badge": "Completed · Specialized",
            "slug": "data-science-specialization",
            "description": "Completed comprehensive Data Science specialization covering data wrangling, exploratory analysis, statistical modeling, machine learning pipelines, and interactive executive dashboards.",
            "bullets": [
                "Engineered automated data cleaning and transformation pipelines in Python, Pandas, and SQL",
                "Built predictive classification and regression models evaluating business performance metrics",
                "Developed interactive analytics dashboards in Streamlit and Plotly for real-time data visibility",
                "Tuned relational database queries and ETL pipelines for low-latency operational reporting"
            ],
            "tech": ["Python", "Pandas", "Plotly", "SQL", "Scikit-Learn", "Streamlit", "Data Pipelines"]
        },
        {
            "id": "04",
            "period": "2023 — Present",
            "company": "BS Computer Science",
            "role": "BSCS — 5th Semester Undergraduate",
            "type": "Undergraduate Degree · Karachi, PK",
            "badge": "5th Semester · In Progress",
            "slug": "bscs-computer-science",
            "description": "Pursuing Bachelor of Science in Computer Science (BSCS) in 5th Semester in Karachi, Pakistan. High academic performance while engineering applied production software and autonomous AI systems.",
            "bullets": [
                "Core focus in Algorithms, Operating Systems, Database Architecture, and Software Engineering",
                "Bridging rigorous computational theory with production Next.js platforms and autonomous AI systems",
                "Applied coursework directly to client engagements and high-velocity open-source tooling"
            ],
            "tech": ["C++", "Python", "SQL", "Data Structures", "Algorithms", "Software Engineering"]
        }
    ]
}


class SiteSettings(Base):
    __tablename__ = "site_settings"

    id = Column(String(50), primary_key=True, default="singleton")
    name = Column(String(150), nullable=False, default=DEFAULT_SITE_SETTINGS["name"])
    role = Column(String(200), nullable=False, default=DEFAULT_SITE_SETTINGS["role"])
    headline = Column(String(255), nullable=False, default=DEFAULT_SITE_SETTINGS["headline"])
    tagline = Column(String(500), nullable=False, default=DEFAULT_SITE_SETTINGS["tagline"])
    subtitle = Column(Text, nullable=False, default=DEFAULT_SITE_SETTINGS["subtitle"])
    availability_text = Column(String(255), nullable=False, default=DEFAULT_SITE_SETTINGS["availabilityText"])
    available = Column(Boolean, nullable=False, default=True)
    degree = Column(String(150), nullable=False, default=DEFAULT_SITE_SETTINGS["degree"])
    company = Column(String(150), nullable=False, default=DEFAULT_SITE_SETTINGS["company"])
    avatar_url = Column(String(500), nullable=False, default=DEFAULT_SITE_SETTINGS["avatarUrl"])
    resume_url = Column(String(500), nullable=False, default=DEFAULT_SITE_SETTINGS["resumeUrl"])
    bio_paragraphs = Column(Text, nullable=False, default=lambda: json.dumps(DEFAULT_SITE_SETTINGS["bioParagraphs"]))
    metrics = Column(Text, nullable=False, default=lambda: json.dumps(DEFAULT_SITE_SETTINGS["metrics"]))
    email = Column(String(255), nullable=False, default=DEFAULT_SITE_SETTINGS["email"])
    phone = Column(String(100), nullable=False, default=DEFAULT_SITE_SETTINGS["phone"])
    whatsapp = Column(String(500), nullable=False, default=DEFAULT_SITE_SETTINGS["whatsapp"])
    location = Column(String(200), nullable=False, default=DEFAULT_SITE_SETTINGS["location"])
    github_url = Column(String(500), nullable=False, default=DEFAULT_SITE_SETTINGS["githubUrl"])
    linkedin_url = Column(String(500), nullable=False, default=DEFAULT_SITE_SETTINGS["linkedinUrl"])
    twitter_url = Column(String(500), nullable=False, default=DEFAULT_SITE_SETTINGS["twitterUrl"])
    instagram_url = Column(String(500), nullable=False, default=DEFAULT_SITE_SETTINGS["instagramUrl"])
    website_url = Column(String(500), nullable=False, default=DEFAULT_SITE_SETTINGS["websiteUrl"])
    skills = Column(Text, nullable=False, default=lambda: json.dumps(DEFAULT_SITE_SETTINGS["skills"]))
    experience = Column(Text, nullable=False, default=lambda: json.dumps(DEFAULT_SITE_SETTINGS["experience"]))
    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        default=lambda: datetime.now(timezone.utc),
        onupdate=func.now(),
    )

    def to_dict(self) -> dict:
        def safe_json(raw: str | None, fallback):
            if not raw:
                return fallback
            try:
                return json.loads(raw)
            except Exception:
                return fallback

        return {
            "id": self.id,
            "name": self.name,
            "role": self.role,
            "headline": self.headline,
            "tagline": self.tagline,
            "subtitle": self.subtitle,
            "availabilityText": self.availability_text,
            "available": bool(self.available),
            "degree": self.degree,
            "company": self.company,
            "avatarUrl": self.avatar_url,
            "resumeUrl": self.resume_url,
            "bioParagraphs": safe_json(self.bio_paragraphs, DEFAULT_SITE_SETTINGS["bioParagraphs"]),
            "metrics": safe_json(self.metrics, DEFAULT_SITE_SETTINGS["metrics"]),
            "email": self.email,
            "phone": self.phone,
            "whatsapp": self.whatsapp,
            "location": self.location,
            "githubUrl": self.github_url,
            "linkedinUrl": self.linkedin_url,
            "twitterUrl": self.twitter_url,
            "instagramUrl": self.instagram_url,
            "websiteUrl": self.website_url,
            "skills": safe_json(self.skills, DEFAULT_SITE_SETTINGS["skills"]),
            "experience": safe_json(self.experience, DEFAULT_SITE_SETTINGS["experience"]),
            "updatedAt": self.updated_at.isoformat() if self.updated_at else None,
        }
