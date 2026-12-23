
# Hello World — Full Stack Application

A simple full-stack application built using Next.js, FastAPI, and PostgreSQL.

## Architecture

- **Frontend:** Next.js with TypeScript
- **Backend:** Python FastAPI
- **Database:** PostgreSQL
- **Containerization:** Docker and Docker Compose

## Project Structure

```text
block-4/
├── frontend/
│   ├── src/app/
│   └── Dockerfile
├── backend/
│   ├── app/main.py
│   ├── requirements.txt
│   └── Dockerfile
├── database/
│   └── init.sql
├── compose.yaml
├── .env.example
├── .gitignore
└── README.md
```

## Prerequisites

Install the following:
- Git
- Node.js and npm
- Python
- Docker Desktop

## Run Locally

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd ai-training-1/foundations/block-4
```

### 2. Create environment file

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

### 3. Start the application

```bash
docker compose up --build
```

This starts the frontend, backend API, and PostgreSQL database.

### 4. Open the application

- Frontend: http://localhost:3000
- API health: http://localhost:8000/health
- API message: http://localhost:8000/api/message
- API documentation: http://localhost:8000/docs

### 5. Stop the application

Press `Ctrl + C`, then run:

```bash
docker compose down
```

To remove the database volume and its stored data too:

```bash
docker compose down -v
```

**Warning:** The second command permanently deletes the local database volume.

## Environment Variables

See `.env.example` for the required local environment variables.

Do not commit `.env` or production secrets.

## Deployment

- Frontend: Vercel
- Backend API: Railway
- Database: Railway PostgreSQL

Production URLs will be added here after deployment.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | API health check |
| GET | `/api/message` | Reads a message from PostgreSQL |

## Data Flow

The Next.js frontend sends an HTTP request to the FastAPI backend. The backend queries PostgreSQL and returns the stored message as JSON. The frontend displays that response.

## Author

Full Stack Hello World project — Foundations Block 4.
