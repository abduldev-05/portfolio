import sys
import os
import uuid
import pytest
from fastapi.testclient import TestClient

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.main import app
from app.core.config import settings

client = TestClient(app)


def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"


def test_public_projects():
    response = client.get("/api/v1/projects")
    assert response.status_code == 200
    data = response.json()
    assert data.get("success") is True


def test_public_blog():
    response = client.get("/api/v1/blog")
    assert response.status_code == 200
    data = response.json()
    assert data.get("success") is True


def test_admin_routes_unauthorized():
    response = client.get("/api/v1/admin/dashboard")
    assert response.status_code == 401

    response = client.post(
        "/api/v1/projects",
        json={
            "title": "Unauthorized Project",
            "slug": "unauthorized-project",
            "description": "Test",
        },
    )
    assert response.status_code == 401


def test_admin_end_to_end_crud_lifecycle(monkeypatch):
    expected_password = (os.getenv("ADMIN_PASSWORD") or settings.ADMIN_PASSWORD or "").strip()
    if not expected_password:
        expected_password = "test-admin-password-001"
        monkeypatch.setenv("ADMIN_PASSWORD", expected_password)

    wrong_res = client.post("/api/v1/admin/login", json={"password": "wrong-password-999"})
    assert wrong_res.status_code == 401

    login_res = client.post("/api/v1/admin/login", json={"password": expected_password})
    assert login_res.status_code == 200
    login_data = login_res.json()
    assert login_data["success"] is True
    token = login_data["data"]["access_token"]
    assert token

    padded_login_res = client.post("/api/v1/admin/login", json={"password": f"  {expected_password}\r\n"})
    assert padded_login_res.status_code == 200

    auth_headers = {"Authorization": f"Bearer {token}"}

    dash_res = client.get("/api/v1/admin/dashboard", headers=auth_headers)
    assert dash_res.status_code == 200
    assert dash_res.json()["success"] is True
    assert "overview" in dash_res.json()["data"]

    unique_suffix = uuid.uuid4().hex[:8]
    project_slug = f"e2e-test-project-{unique_suffix}"
    blog_slug = f"e2e-test-blog-{unique_suffix}"

    project_id = None
    blog_id = None
    contact_id = None

    try:
        create_proj_res = client.post(
            "/api/v1/projects",
            headers=auth_headers,
            json={
                "title": "E2E Test Project",
                "slug": project_slug,
                "description": "Automated end-to-end test project description.",
                "longDesc": "Detailed description for E2E verification.",
                "category": "Agentic AI",
                "tech": ["Next.js", "FastAPI", "LangGraph"],
                "imageUrl": "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
                "liveUrl": "https://example.com",
                "githubUrl": "https://github.com/abdulrehman/e2e",
                "featured": True,
                "published": True,
                "order": 99,
            },
        )
        assert create_proj_res.status_code == 200
        proj_data = create_proj_res.json()["data"]
        project_id = proj_data["id"]
        assert proj_data["slug"] == project_slug
        assert proj_data["category"] == "Agentic AI"

        update_proj_res = client.put(
            f"/api/v1/projects/{project_id}",
            headers=auth_headers,
            json={
                "title": "E2E Test Project Updated",
                "featured": False,
                "published": False,
                "tech": "Python, PyTorch",
            },
        )
        assert update_proj_res.status_code == 200
        updated_proj = update_proj_res.json()["data"]
        assert updated_proj["title"] == "E2E Test Project Updated"
        assert updated_proj["featured"] is False
        assert updated_proj["published"] is False
        assert updated_proj["tech"] == ["Python", "PyTorch"]

        delete_proj_res = client.delete(f"/api/v1/projects/{project_id}", headers=auth_headers)
        assert delete_proj_res.status_code == 200
        project_id = None

        create_blog_res = client.post(
            "/api/v1/blog",
            headers=auth_headers,
            json={
                "title": "E2E Test Blog Post",
                "slug": blog_slug,
                "excerpt": "Automated E2E blog excerpt for verification.",
                "content": "<h2>Introduction</h2><p>Testing blog CRUD workflow.</p>",
                "tags": ["Agentic AI", "FastAPI"],
                "readTime": 6,
                "published": False,
            },
        )
        assert create_blog_res.status_code == 200
        blog_data = create_blog_res.json()["data"]
        blog_id = blog_data["id"]
        assert blog_data["slug"] == blog_slug
        assert blog_data["readTime"] == 6

        list_blog_res = client.get("/api/v1/blog/admin/all", headers=auth_headers)
        assert list_blog_res.status_code == 200
        all_posts = list_blog_res.json()["data"]
        assert any(p["id"] == blog_id for p in all_posts)

        update_blog_res = client.put(
            f"/api/v1/blog/{blog_id}",
            headers=auth_headers,
            json={
                "title": "E2E Test Blog Post Published",
                "published": True,
                "readTime": 8,
            },
        )
        assert update_blog_res.status_code == 200
        updated_blog = update_blog_res.json()["data"]
        assert updated_blog["title"] == "E2E Test Blog Post Published"
        assert updated_blog["published"] is True
        assert updated_blog["readTime"] == 8

        delete_blog_res = client.delete(f"/api/v1/blog/{blog_id}", headers=auth_headers)
        assert delete_blog_res.status_code == 200
        blog_id = None

        create_contact_res = client.post(
            "/api/v1/contact",
            json={
                "name": "QA Test User",
                "email": "qa@example.com",
                "subject": "Automated E2E Contact Verification",
                "message": "This is an automated test message with more than twenty characters.",
            },
        )
        assert create_contact_res.status_code == 200
        contact_id = create_contact_res.json()["data"]["id"]

        inbox_res = client.get("/api/v1/contact", headers=auth_headers)
        assert inbox_res.status_code == 200
        contacts_list = inbox_res.json()["data"]
        assert any(c["id"] == contact_id for c in contacts_list)

        read_res = client.patch(f"/api/v1/contact/{contact_id}/read", headers=auth_headers)
        assert read_res.status_code == 200
        assert read_res.json()["data"]["status"] == "READ"

        status_res = client.patch(
            f"/api/v1/contact/{contact_id}/status",
            headers=auth_headers,
            json={"status": "REPLIED"},
        )
        assert status_res.status_code == 200
        assert status_res.json()["data"]["status"] == "REPLIED"

        del_contact_res = client.delete(f"/api/v1/contact/{contact_id}", headers=auth_headers)
        assert del_contact_res.status_code == 200
        contact_id = None
    finally:
        if project_id:
            client.delete(f"/api/v1/projects/{project_id}", headers=auth_headers)
        if blog_id:
            client.delete(f"/api/v1/blog/{blog_id}", headers=auth_headers)
        if contact_id:
            client.delete(f"/api/v1/contact/{contact_id}", headers=auth_headers)
