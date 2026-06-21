# HR / People Analytics Dashboard

A web dashboard for HR and People teams showing headcount, attrition, time-to-hire, diversity, and employee satisfaction metrics. Uses synthetic seed data (no real PII).

## Stack

| Layer    | Technology                                      |
|----------|-------------------------------------------------|
| Frontend | React (Vite), Recharts, Axios, React Router   |
| Backend  | Python 3.11, Flask, Marshmallow, PyMongo        |
| Database | MongoDB 7                                       |
| Runtime  | Docker Compose                                  |

## Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (recommended)
- Or, for local development without Docker:
  - Python 3.11+
  - Node.js 20+
  - MongoDB 7 running locally

## Quick start (Docker)

All ports are configured in `.env` — edit that file if you have port conflicts.

```bash
# 1. Start the stack
docker compose up --build

# 2. Seed the database (first run, or when you want fresh data)
docker compose run --rm backend python -m seed.SeedData

# 3. Open the dashboard
open http://localhost:5180
```

Stop the stack:

```bash
docker compose down
```

## Local development (without Docker)

### 1. Configure environment

Copy or edit `.env` in the project root. Key variables:

| Variable | Description |
|----------|-------------|
| `FRONTEND_PORT` | Host port for the frontend (default `5180`) |
| `BACKEND_PORT` | Host port for the API (default `5060`) |
| `MONGO_URI` | Mongo connection string |
| `CORS_ORIGINS` | Allowed browser origins for the API |

### 2. Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python -m seed.SeedData    # populate MongoDB
python run.py              # API on BACKEND_PORT
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev                # dashboard on FRONTEND_PORT
```

The Vite dev server proxies `/api` requests to the backend — no CORS setup needed for local dev.

## API endpoints

Base path: `/api`

| Method | Path            | Description                          |
|--------|-----------------|--------------------------------------|
| GET    | `/api/health`   | Health check                         |
| GET    | `/api/overview` | KPI summary                          |
| GET    | `/api/headcount`| Headcount breakdown and trend        |
| GET    | `/api/attrition`| Attrition rate and breakdown         |
| GET    | `/api/hiring`   | Time-to-hire metrics                 |
| GET    | `/api/diversity`| Gender/ethnicity representation      |
| GET    | `/api/satisfaction` | eNPS and engagement            |
| GET    | `/api/filters`  | Distinct departments and locations   |

All data endpoints accept optional query params: `start`, `end`, `department`, `location`.

## Troubleshooting

**Dashboard shows no data / API error**

- Ensure the backend is running (`curl http://localhost:5060/api/health` should return `{"status":"ok"}`).
- If using Docker, run the seed script (see above).
- Use `http://localhost:5180` (not `127.0.0.1`) if you hit CORS issues outside Docker.

**Port already in use**

- Change `FRONTEND_PORT` or `BACKEND_PORT` in `.env`, then restart.
- Only one process should bind each port. If Docker is down but `curl localhost:5060` still works, a local `python run.py` may still be running:

```bash
lsof -i :5060
kill <PID>
```

**Docker vs local backend**

- `docker compose down` stops containers only — it does not stop a separately launched `python run.py`.

## Project structure

```
hr-analytics-dashboard/
├── backend/          Flask API, services, seed script
├── frontend/         React dashboard
├── docker-compose.yml
└── .env.example          Port and connection configuration template
```
