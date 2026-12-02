# Argrowth Lab — Portfolio Backend (FastAPI + SQLAlchemy + PostgreSQL / NeonDB)

A modern, high-performance, asynchronous REST API powering the portfolio for Abdul Rehman (Argrowth Lab).

## Tech Stack
- **Framework**: FastAPI (Python 3.11+)
- **Server**: Uvicorn
- **ORM**: SQLAlchemy 2.0
- **Migrations**: Alembic
- **Database**: PostgreSQL (NeonDB) / SQLite fallback for local test
- **Validation**: Pydantic v2
- **Rate Limiting**: SlowAPI

## Setup Instructions

### 1. Configure NeonDB Database
1. Go to [https://neon.tech](https://neon.tech) and create a project (`portfolio-backend`).
2. Copy your PostgreSQL connection string:
   ```
   postgresql://username:password@ep-xxx.eu-central-1.aws.neon.tech/neondb?sslmode=require
   ```
3. Add it to `backend/.env` as `DATABASE_URL`.

### 2. Install Dependencies
```bash
pip install -r requirements.txt
```

### 3. Seed Database
```bash
python seed.py
```

### 4. Run Development Server
```bash
uvicorn app.main:app --reload --port 5000
```

- API Base URL: `http://localhost:5000/api/v1`
- Interactive Swagger UI: `http://localhost:5000/docs`
- ReDoc UI: `http://localhost:5000/redoc`
- Health Check: `http://localhost:5000/health`
