# 🚀 Sprint 3 Production Deployment Guide
**Responsible Member:** Brik Djalel (Backend Reliability & Deployment Specialist)

This guide documents the procedures for deploying **1v1 Coding Duel (Sprint 3)** to production environments, including Docker containers, Render, and Railway.

---

## 1. Local Production Execution

To run the application in production mode locally:

```bash
# 1. Install dependencies
npm ci

# 2. Compile frontend assets to dist/
npm run build

# 3. Launch production server
npm start
```
The server will bind to `process.env.PORT` (defaults to `3000`).  
Visit: `http://localhost:3000`

---

## 2. Docker Container Deployment

The project provides a multi-stage `Dockerfile` creating a lightweight, secure Alpine Linux container:

```bash
# 1. Build Docker image
docker build -t 1v1-coding-duel-sprint3 .

# 2. Run container mapping port 3000
docker run -d -p 3000:3000 --name duel-app 1v1-coding-duel-sprint3

# 3. Check container logs
docker logs -f duel-app
```

---

## 3. 1-Click Deployment to Render

The repository includes a `render.yaml` blueprint specification:

1. Push your repository to GitHub.
2. Log in to [Render](https://render.com).
3. Click **New +** -> **Blueprint**.
4. Connect this GitHub repository. Render will automatically detect `render.yaml` and configure:
   - **Environment:** Node
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Health Check Endpoint:** `/api/health`
5. Click **Apply**. Once built, your application will be live with full WebSocket support and automated HTTPS.

---

## 4. Deployment to Railway

1. Log in to [Railway](https://railway.app).
2. Click **New Project** -> **Deploy from GitHub repo**.
3. Select this repository.
4. Railway will automatically detect the Node.js application:
   - Set Build Command: `npm install && npm run build`
   - Set Start Command: `npm start`
5. Ensure `PORT` environment variable is exposed. Railway provides an automatic public domain with WebSocket support enabled.

---

## 5. Health Check & Monitoring

Once deployed, the health monitoring endpoint verifies service readiness:

```bash
curl https://your-hosted-domain.com/api/health
```

Expected JSON response:
```json
{
  "status": "ok",
  "sprint": "Sprint 3: Hardening, Deployment & Final Demo",
  "environment": "production",
  "uptimeSeconds": 1420,
  "activeRooms": 2,
  "problemsCount": 11,
  "memoryUsageMB": {
    "rss": 48,
    "heapUsed": 24,
    "heapTotal": 32
  }
}
```
