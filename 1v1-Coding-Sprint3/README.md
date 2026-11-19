# ⚔️ 1v1 Coding Duel — Sprint 3

> **Sprint 3 Focus:** Hardening, Deployment and Final Demo  
> **Sprint Goal:** Deliver a stable, hosted MVP that works for two players on separate devices and is ready for demonstration.

---

## 👥 Scrum Team Ownership

| Role | Team Member | Primary Responsibility |
|---|---|---|
| **Backend Reliability & Deployment Specialist** | **Brik Djalel** | Production server hardening, dynamic `PORT` handling, graceful shutdown (`SIGTERM`/`SIGINT`), interval cleanup memory leak guards, health monitoring endpoint (`/api/health`), room inspection (`/api/rooms/:code`), static SPA serving (`dist/`), and cloud deployment configuration (`render.yaml`, `Dockerfile`). |
| **Frontend & UI Polish Specialist** | **Djerbouaa Zakaria** | Responsive UI hardening, audio mute toggle persistence (`localStorage`), urgent timer alert below 60s, 1-click clipboard link sharing with direct query param auto-fill (`?join=CODE`), celebratory confetti fireworks, and accessible keyboard shortcuts (`Ctrl + Enter`). |
| **Execution Sandbox & QA Specialist** | **Arfaoui Mohamed Anis** | Automated E2E multi-client integration & regression test suite (`test/sprint3.test.js`), 11-problem algorithmic bank verification, Web Worker sandbox with 2000ms safety timeout guard against infinite loops, QA validation matrix (`docs/test-cases.md`), and documented known limitations. |

---

## 🚀 Quick Start & Installation

### 1. Prerequisites
- **Node.js**: v18+ (tested on v22)
- **npm**: v9+

### 2. Install Dependencies
```bash
cd 1v1-Coding-Sprint3
npm install
```

### 3. Build Production Frontend
```bash
npm run build
```

### 4. Start the Application

#### Option A: Development Mode (Recommended for Development)
```bash
npm run dev
```
Starts both the **Express/Socket.IO backend server (port 3000)** and the **Vite hot-reloading frontend (port 5173)** concurrently in a single terminal. Open **[http://localhost:5173](http://localhost:5173)** in your browser!

#### Option B: Production Server
```bash
npm run build
npm start
```
Runs the hardened production HTTP & WebSocket server on **[http://localhost:3000](http://localhost:3000)** (serving pre-built static assets from `dist/`). Open it on two browser tabs or two devices on the same local network!

---

## 🧪 Automated Testing

Execute the comprehensive multi-client integration and regression test suite:

```bash
npm test
```

This verifies:
1. **Production Health & Monitoring Endpoints:** Verifies `GET /api/health` and `GET /api/problems` report system uptime, memory metrics, active rooms, and problem counts (**US-10**).
2. **Problem Bank Catalog Integrity:** Confirms all 11 challenges possess valid metadata, positive time limits, at least 2 hints, starter functions, and unit tests (**US-05**).
3. **Web Worker Sandboxed Execution:** Validates that correct solutions pass 100% of unit tests, incorrect solutions are rejected with expected vs actual output, and syntax errors are caught cleanly (**US-06 & US-07**).
4. **Room Validation Guards:** Ensures server strictly rejects empty nicknames, non-existent room codes, and 3rd players attempting to join a full room (**US-04 & US-11**).
5. **Synchronized 3-2-1 Countdown:** Confirms both connected players simultaneously receive countdown ticks before entering the arena (**US-05**).
6. **Shared Problem Delivery:** Verifies both clients receive the identical algorithmic challenge and starter template (**US-05**).
7. **Server-Authoritative Clock:** Confirms server 1-second interval broadcasts authoritative timer ticks (**US-08**).
8. **Live Opponent Progress:** Confirms test execution updates the opponent's progress bar in real time (**US-07**).
9. **Atomic First-to-Solve Win Resolution:** Validates that the first player submitting 100% passing tests is atomically declared the winner, halting the match timer (**US-08**).
10. **Rematch Negotiation:** Validates that when both players agree to a rematch, a new problem is selected and a fresh countdown is initiated (**US-08**).
11. **Disconnection Forfeit Handling:** Validates that when a player disconnects mid-duel, the remaining player is awarded an immediate forfeit victory (**US-09 & US-11**).
12. **Memory Disposal:** Ensures all interval timers and room memory are disposed cleanly upon completion.

---

## 📱 Two-Device Review Demo (Sprint 3 Release)

1. **Host on Device A (e.g. Laptop / Desktop):**
   - Open `http://localhost:3000` (or local IP: `http://<IP>:3000`).
   - Enter nickname `Alice`, select `🟢 Easy (5m)`, and click **Create Room & Enter Lobby**.
   - Note the generated 6-character room code (e.g., `WU7RRV`).
2. **Join on Device B (e.g. Phone / Second Device):**
   - Open `http://<IP>:3000` (or open direct link `http://<IP>:3000?join=WU7RRV`).
   - Enter nickname `Bob` and click **Join Duel Room**.
3. **Synchronized Countdown (US-05):**
   - Both devices simultaneously display the synchronized 3-2-1-DUEL countdown overlay.
4. **Shared Challenge & Authoritative Timer (US-05 & US-08):**
   - Both devices receive the exact same problem description, examples, starter code, and server-controlled clock.
5. **Live Opponent Progress Bar (US-07):**
   - In Bob's window, run code passing partial tests. Alice's screen immediately reflects Bob's progress in real time.
6. **Infinite Loop Safety Guard (US-06):**
   - Type `while(true) {}` and click **Run & Test**. Notice the Web Worker terminates after 2000ms safety timeout without freezing the browser UI.
7. **Atomic First-to-Solve Win & Rematch (US-08):**
   - In Alice's window, enter the correct solution and submit (`Ctrl + Enter`).
   - Alice receives the **VICTORY!** modal with celebratory confetti fireworks; Bob receives the **DEFEAT** modal.
   - Both players click **Request Rematch** to instantly start a new match with a new problem!

---

## 🚢 Production Deployment

The project is production-ready and includes containerization and cloud blueprints:

- **Docker:**
  ```bash
  docker build -t 1v1-coding-duel-sprint3 .
  docker run -d -p 3000:3000 1v1-coding-duel-sprint3
  ```
- **Render:** Deploy directly using the included [`render.yaml`](./render.yaml).
- **Railway:** Follow instructions in [`docs/deployment-guide.md`](./docs/deployment-guide.md).

---

## ⚠️ Documented Known Limitations

1. **Client-Side Worker Execution Model:**  
   Code is executed and validated in the contestant's browser Web Worker rather than a remote isolated container (e.g., Docker / Judge0). While this provides instantaneous sub-5ms feedback with zero server computing costs, a technically skilled user could inspect test cases in browser DevTools. For academic and friendly competitive use cases, this architecture was deliberately chosen for speed and simplicity.
2. **JavaScript Only:**  
   The platform focuses exclusively on JavaScript (ES6) algorithmic challenges. Multi-language support (Python, C++) is identified as a post-MVP roadmap item.

---

## 📁 Sprint 3 File Structure

```
1v1-Coding-Sprint3/
├── server.js                  # Production Express & Socket.IO server with health check (Brik Djalel)
├── server/
│   ├── rooms.js               # In-memory room store & memory leak teardown (Brik Djalel)
│   ├── gameLogic.js           # Authoritative timer, hints, win referee & forfeit (Brik Djalel)
│   └── socketHandlers.js      # Socket event listeners & dispatchers (Brik Djalel)
├── problems.json              # 11 algorithmic challenges with verified unit tests (Arfaoui Mohamed Anis)
├── package.json               # Project manifest & npm scripts (Shared)
├── vite.config.js             # Vite bundler, Tailwind CSS & proxy config (Djerbouaa Zakaria)
├── index.html                 # HTML shell, fonts & meta tags (Djerbouaa Zakaria)
├── Dockerfile                 # Multi-stage production container build (Brik Djalel)
├── render.yaml                # 1-click Render cloud deployment blueprint (Brik Djalel)
├── public/
│   └── runner.js              # Isolated Web Worker runner with console interception (Arfaoui Mohamed Anis)
├── docs/
│   ├── socket-events.md       # Complete Socket.IO event contract (Arfaoui Mohamed Anis)
│   ├── test-cases.md          # Manual testing checklist & QA validation matrix (Arfaoui Mohamed Anis)
│   └── deployment-guide.md    # Production deployment guide for Docker & Cloud (Brik Djalel)
├── test/
│   └── sprint3.test.js        # Automated E2E multi-client integration test (Arfaoui Mohamed Anis)
└── src/
    ├── main.jsx               # React entry point (Djerbouaa Zakaria)
    ├── App.jsx                # React state machine & socket orchestrator (Djerbouaa Zakaria)
    ├── index.css              # Dark arcade styling & animations (Djerbouaa Zakaria)
    ├── components/
    │   ├── Header.jsx         # Navigation bar, sound toggle & connection status (Djerbouaa Zakaria)
    │   ├── HomeScreen.jsx     # Landing view: Nickname, Difficulty, Create & Join (Djerbouaa Zakaria)
    │   ├── LobbyScreen.jsx    # Waiting arena: Room code, copy links & player presence (Djerbouaa Zakaria)
    │   ├── CountdownOverlay.jsx # Synchronized 3-2-1-DUEL animated countdown (Djerbouaa Zakaria)
    │   ├── DuelScreen.jsx     # Two-column IDE arena with CodeMirror 6 & test runner (Djerbouaa Zakaria)
    │   └── GameOverModal.jsx  # Victory/Defeat/Draw modal & rematch coordinator (Djerbouaa Zakaria)
    └── utils/
        ├── socket.js          # Socket.IO client singleton (Djerbouaa Zakaria)
        ├── codeRunner.js      # Worker spawner with 2000ms safety timeout guard (Arfaoui Mohamed Anis)
        └── audio.js           # Web Audio API synthesized retro sound effects (Arfaoui Mohamed Anis)
```
