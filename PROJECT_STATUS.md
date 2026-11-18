# ⚔️ 1v1 Coding Duel — Project Status, Architecture & Roadmap

> **Document Type:** Project Status, System Architecture & Final Evaluation Guide  
> **Course:** Agile Development — Master's in Software Engineering and Smart Systems (ILSI)  
> **Institution:** University of Abdelhamid Mehri - Constantine 2 | Faculty of NTIC  
> **Professor / Certified by:** Dr. BOUANAKA Mohamed Ali  
> **Agile Scrum Team:**
> - **Backend Reliability & Deployment Architect:** Brik Djalel
> - **Frontend & UI/UX Specialist:** Djerbouaa Zakaria
> - **Execution Sandbox, Problem Bank & QA Specialist:** Arfaoui Mohamed Anis

---

## 📌 Table of Contents
1. [Where We Are Right Now in the Project](#1-where-we-are-right-now-in-the-project)
2. [What Has Been Done (Sprint-by-Sprint Deliverables)](#2-what-has-been-done-sprint-by-sprint-deliverables)
3. [Repository & Directory Structure](#3-repository--directory-structure)
4. [Technologies & Tools Used](#4-technologies--tools-used)
5. [What Is Left to Do](#5-what-is-left-to-do)
6. [Critical Knowledge for Project Defense & Presentation](#6-critical-knowledge-for-project-defense--presentation)
   - [The Client-Side Sandbox & Known Limitation Defense](#the-client-side-sandbox--known-limitation-defense)
   - [Infinite Loop Safety Guard](#infinite-loop-safety-guard)
   - [Server-Authoritative Timer & Atomic Win Resolution](#server-authoritative-timer--atomic-win-resolution)
   - [Pure Synthesized Web Audio API](#pure-synthesized-web-audio-api)
   - [Live Two-Device Demonstration Script](#live-two-device-demonstration-script)

---

## 1. Where We Are Right Now in the Project

We have reached the **full completion of Sprint 3** (the final deliverable of the Agile Scrum Plan):

| Milestone | Target | Status | Verification |
|---|---|:---:|---|
| **Sprint 1** | Foundation & Multiplayer Rooms (US-01 to US-04) | ✅ **Completed** | Full Socket.IO lobby sync, disambiguated codes, automated tests. |
| **Sprint 2** | Coding Challenge & Match Logic (US-05 to US-09) | ✅ **Completed** | CodeMirror 6, Web Worker sandbox, 11 challenges, atomic win, timer ticks. |
| **Sprint 3** | Hardening, Deployment & Final Demo (US-10 to US-12) | ✅ **Completed** | Production server, health monitoring, Docker/Render configs, 88/88 tests passing, build green. |
| **Commit Status** | Local Git Repository | ✅ **Committed** | Commit `306c811` on branch `main` (clean working tree). |

The application is fully functional, hardened against edge cases (memory leaks, infinite loops, disconnection forfeits, duplicate submissions), bundled into production assets (`dist/`), and ready for live hosting and academic demonstration.

---

## 2. What Has Been Done (Sprint-by-Sprint Deliverables)

### 🔹 Sprint 1: Foundation and Multiplayer Rooms (`1v1-Coding-Sprint1/`)
* **Room Code Generation:** Generates collision-free 6-character alphanumeric codes excluding visually confusing characters (`0`, `O`, `1`, `I`, `L`).
* **Lobby Synchronization:** Real-time presence detection across WebSockets; dynamic rendering of host and guest player slots.
* **1-Click Invitation:** Clipboard actions for room codes and direct URL parameter links (`?join=CODE`).
* **Validation Guards:** Strict rejection of blank nicknames, non-existent room codes, and 3rd players attempting to join a full room.
* **Automated Testing:** `test/sprint1.test.js` validating multi-client socket handshakes and capacity limits.

### 🔹 Sprint 2: Coding Challenge & Match Logic (`1v1-Coding-Sprint2/`)
* **Synchronized 3-2-1 Countdown:** Full-screen animated overlay counting down simultaneously on both screens with audio cues.
* **In-Browser IDE:** CodeMirror 6 with JavaScript ES6 syntax highlighting, bracket matching, line numbers, and the One Dark theme.
* **Web Worker Execution Sandbox:** Sandboxed code execution in an isolated browser thread (`public/runner.js`) with an enforced **2000ms safety timeout** guarding against infinite loops.
* **11-Problem Algorithmic Catalog:** Curated problem dataset (`problems.json`) across Easy (5m), Medium (10m), and Hard (15m) difficulty tiers.
* **Server-Authoritative Clock:** 1-second interval timer emitted strictly by the backend (`timer_tick`).
* **Progressive Hints:** Automatically dispatched at 1/3 and 2/3 of elapsed duration with audio chimes.
* **Live Opponent Progress:** Dynamic progress bars updating in real time as opponents pass test cases.
* **Authoritative Referee:** First-to-solve atomic win resolution, time expiration draw, and mid-match forfeit detection.
* **Rematch System:** Mutual rematch negotiation triggering a fresh countdown with a new problem.
* **Automated Testing:** `test/sprint2.test.js` covering 18 integration test scenarios.

### 🔹 Sprint 3: Hardening, Deployment & Final Demo (`1v1-Coding-Sprint3/`)
* **Production Server Hardening:** Dynamic `PORT` resolution (`process.env.PORT || 3000`), CORS configuration, WebSocket with polling fallback, and static asset serving from `dist/`.
* **Health & Monitoring Endpoints:**
  - `GET /api/health`: Exposes system uptime, RSS and heap memory consumption, active room counts, and problem bank metrics.
  - `GET /api/problems`: Summarizes available coding challenges, time limits, and test case counts.
  - `GET /api/rooms/:code`: Provides real-time inspection of room states, player connections, and scores.
* **Graceful Teardown & Memory Leak Prevention:** Implemented `clearAllRooms()` and OS signal handlers (`SIGTERM`, `SIGINT`) properly disposing of active `setInterval` timers upon match completion or disconnection.
* **Atomic Win Lock:** Boolean lock preventing race conditions or duplicate win declarations when players submit near-simultaneously.
* **Frontend Polish & Persistence:** Audio mute toggle persisted in `localStorage`; urgent pulsing red timer alert when remaining time falls below 60s; celebratory confetti fireworks.
* **Deployment Blueprint:** Containerized multi-stage `Dockerfile`, `.dockerignore`, and 1-click cloud blueprint `render.yaml`.
* **Comprehensive Regression Suite:** Automated integration test (`test/sprint3.test.js`) executing **88 automated assertions** with a 100% pass rate.
* **QA & Documentation:** Formal Socket Contract (`docs/socket-events.md`), QA Validation Matrix (`docs/test-cases.md`), and Production Deployment Guide (`docs/deployment-guide.md`).

---

## 3. Repository & Directory Structure

```text
complete-1v1coding/
├── 1v1-Coding-Sprint1/        # Sprint 1 Deliverable: Foundation and Multiplayer Rooms
│   ├── server.js              # Express + Socket.IO server entry
│   ├── server/                # In-memory room store & socket handlers
│   ├── src/                   # React frontend (Header, Home, Lobby)
│   ├── test/sprint1.test.js   # Multi-client socket integration test
│   └── docs/                  # Event contracts and test matrix
│
├── 1v1-Coding-Sprint2/        # Sprint 2 Deliverable: Coding Challenge & Match Logic
│   ├── server.js              # Express + Socket.IO server
│   ├── server/gameLogic.js    # Authoritative timer, hints & win referee
│   ├── public/runner.js       # Web Worker execution sandbox
│   ├── src/components/        # DuelScreen (CodeMirror 6), CountdownOverlay, GameOverModal
│   ├── src/utils/             # codeRunner.js (2s timeout), audio.js (Web Audio API)
│   ├── problems.json          # 11 algorithmic coding challenges
│   └── test/sprint2.test.js   # Multi-client duel integration test
│
├── 1v1-Coding-Sprint3/        # Sprint 3 Deliverable: Hardening, Deployment & Final Demo
│   ├── server.js              # Production server with /api/health & graceful shutdown
│   ├── server/rooms.js        # Hardened room manager with interval teardown
│   ├── server/gameLogic.js    # Authoritative game referee with atomic win lock
│   ├── server/socketHandlers.js # Validated socket event listeners
│   ├── public/runner.js       # Isolated Web Worker with console interception
│   ├── Dockerfile             # Multi-stage production container build
│   ├── render.yaml            # Render 1-click cloud deployment blueprint
│   ├── problems.json          # Curated algorithmic challenges bank
│   ├── docs/                  # socket-events.md, test-cases.md, deployment-guide.md
│   ├── test/sprint3.test.js   # Comprehensive 88-assertion integration test suite
│   ├── src/                   # Production-hardened React 18 application
│   └── dist/                  # Compiled production bundle
│
├── 1v1-Coding/                # Complete 5-Sprint Implementation (Full Reference Application)
├── report/                    # Academic Specifications & Scrum Project Reports
│   ├── 1v1_Coding_Duel_Project_Report.pdf   # Complete Academic Project Report (PDF)
│   ├── 1v1_Coding_Duel_Project_Report.html  # Standalone Printable Report (HTML)
│   └── 1v1_Coding_Duel_Project_Report.md    # Markdown Specifications
│
├── 1v1_Coding_Duel_Scrum_Sprint_Plan.pdf    # 6-Week / 3-Sprint Scrum Delivery Roadmap
├── README.md                  # Root workspace overview & quick-start guide
└── PROJECT_STATUS.md          # This comprehensive status and architectural briefing
```

---

## 4. Technologies & Tools Used

| Layer / Domain | Technology | Role & Justification |
|---|---|---|
| **Frontend Framework** | **React 18** | Functional component architecture, hooks (`useState`, `useEffect`, `useCallback`, `useMemo`), and single-page state machine transitions (`home` → `lobby` → `in_game`). |
| **Bundler & Build Tool** | **Vite 6** | Lightning-fast development server with Hot Module Replacement (HMR) and optimized Rollup production bundling. |
| **Styling & Design System** | **Tailwind CSS v4** | Modern utility-first CSS engine; custom dark arcade gaming aesthetic, glowing accents, and responsive layout grids. |
| **In-Browser Code Editor** | **CodeMirror 6** (`@uiw/react-codemirror`) | Modular, lightweight browser editor supporting JavaScript syntax highlighting, line numbers, bracket matching, and One Dark theme. |
| **Backend Runtime & HTTP** | **Node.js (v18+) & Express 4** | Lightweight, asynchronous event-driven server handling REST endpoints, health monitoring, and static SPA delivery. |
| **Real-Time Bidirectional Networking** | **Socket.IO 4** | Low-latency full-duplex communication over WebSockets with automatic reconnection, room channel multiplexing, and polling fallback. |
| **Code Execution Sandbox** | **Web Workers API** | Runs untrusted user code in a background thread isolated from the DOM, cookies, and network, with an enforced 2000ms timeout guard. |
| **Audio Engine** | **Web Audio API** | Pure browser audio synthesis using native oscillators (zero external `.mp3` or `.wav` dependencies). |
| **Visual FX** | **Canvas Confetti** | Vector particle physics simulation triggered upon match victory. |
| **Containerization & Cloud** | **Docker & Render** | Multi-stage Docker containerization on Alpine Linux and automated CI/CD blueprint via `render.yaml`. |
| **Project Management** | **Agile Scrum (Jira)** | User stories, story point estimation, sprint backlogs, burndown tracking, and sprint retrospectives. |

---

## 5. What Is Left to Do

Although the codebase and deliverables are feature-complete and tested, the following final operational tasks remain:

1. **Remote Repository Push:**  
   Push the local commit (`306c811`) to GitHub:
   ```bash
   git push origin main
   ```
2. **Cloud Hosting Deployment (Render or Railway):**  
   - Connect the GitHub repository to [Render](https://render.com) using the included `render.yaml` blueprint.
   - Verify WebSocket stability on the public HTTPS/WSS URL (`https://your-app.onrender.com`).
3. **Live Demonstration Rehearsal:**  
   - Test a live match across two separate physical devices (e.g., Laptop on Wi-Fi and Smartphone on cellular data or same Wi-Fi).
   - Rehearse the presentation flow following the demo script below.
4. **Presentation Alignment:**  
   - Prepare presentation slides emphasizing the Scrum methodology, velocity metrics, role separation, and architectural trade-offs.

---

## 6. Critical Knowledge for Project Defense & Presentation

When presenting this project to professors, evaluators, or recruiters, be prepared to answer key technical questions:

### 🛡️ The Client-Side Sandbox & Known Limitation Defense
* **Evaluator Question:** *"Why execute code in the browser instead of on the server? Can't a user cheat by opening Chrome DevTools?"*
* **Our Defense:**
  > *"Yes, client-side execution means test cases are present in browser memory and could be inspected via DevTools. This was an intentional architectural trade-off documented in our Sprint 3 risk register. Executing client-side inside Web Workers allows the application to provide sub-5 millisecond instant test feedback with zero server computing costs and zero backend CPU scaling bottlenecks. For a friendly peer-to-peer coding duel among students, this is ideal. For an enterprise or high-stakes grading platform, a sandboxed server execution engine such as Judge0 or Piston would be integrated, which we have formalized in our Post-MVP Roadmap."*

### ⏱️ Infinite Loop Safety Guard
* **Evaluator Question:** *"What happens if a player writes `while(true) {}`?"*
* **Our Defense:**
  > *"In standard JavaScript, executing an infinite loop on the main UI thread freezes the entire browser tab. In 1v1 Coding Duel, code is dispatched to an isolated Web Worker (`public/runner.js`) while the main thread starts a 2000ms safety timer. If the worker does not return within 2 seconds, the main thread forcefully terminates the worker (`worker.terminate()`), alerts the user with an execution timeout error, and leaves the UI completely fluid and interactive."*

### ⚖️ Server-Authoritative Timer & Atomic Win Resolution
* **Evaluator Question:** *"What happens if both players click Submit at the exact same millisecond?"*
* **Our Defense:**
  > *"The timer and the win referee are strictly server-authoritative. The client never decides if it won; it only emits a `solved` event when its local tests pass. Because Node.js processes events sequentially on a single-threaded event loop, the server locks the win atomically (`room.solveLocked = true`) for the very first event it processes. It immediately halts the room interval timer and broadcasts the winner to both players. The second player's submission is ignored."*

### 🎵 Pure Synthesized Web Audio API
* **Evaluator Question:** *"Why use the Web Audio API instead of playing audio files?"*
* **Our Defense:**
  > *"Traditional audio files (.mp3/.wav) incur network latency, bandwidth overhead, and risk failing to load on poor connections. Our audio engine (`src/utils/audio.js`) uses native browser `AudioContext` oscillators (sine, square, triangle, and sawtooth waves) to synthesize 8-bit retro sound effects on the fly with zero asset dependencies and zero latency."*

---

## 🎬 Live Two-Device Demonstration Script

Follow this step-by-step checklist during the project defense:

1. **Step 1: Room Creation (Host)**
   - Open the web application on Device A (Host Laptop).
   - Enter nickname `Alice`, choose difficulty `🟢 Easy (5m)`, and click **Create Room & Enter Lobby**.
   - Show the 6-character room code (e.g. `WU7RRV`) and explain disambiguation (no `0`, `O`, `1`, `I`).
2. **Step 2: Guest Joining**
   - Open the application on Device B (Mobile Phone or second tab).
   - Enter nickname `Bob`, input code `WU7RRV` (or open direct link `?join=WU7RRV`), and click **Join Duel Room**.
3. **Step 3: Synchronized Countdown (US-05)**
   - Highlight the synchronized full-screen 3-2-1-DUEL animated countdown and audio beeps.
4. **Step 4: Shared Problem Delivery (US-05)**
   - Point out that both players received the exact same algorithmic challenge, examples, and starter function template.
5. **Step 5: Code Execution & Test Feedback (US-06 & US-07)**
   - In Bob's editor, type an incorrect solution (`return a - b;`) and click **Run & Test** (`Ctrl + Enter`).
   - Demonstrate test failure badges, expected vs. actual values, and execution time in milliseconds.
   - Point to Alice's screen: show that Bob's live opponent progress bar did not advance.
6. **Step 6: Infinite Loop Demonstration (US-06)**
   - In Bob's editor, write `while(true) {}` and run it.
   - Show that after 2.0 seconds, the worker is safely terminated with an alert, and the browser UI remains completely responsive.
7. **Step 7: Progressive Hints (US-09)**
   - Observe the server-controlled clock. When elapsed duration hits 1/3, show the audio chime and automatic unlocking of Hint #1.
8. **Step 8: First-to-Solve Victory (US-08)**
   - In Alice's editor, write the correct solution (`return a + b;`) and press `Ctrl + Enter`.
   - Alice's screen explodes with **Victory!** fireworks and victory fanfare.
   - Bob's screen updates simultaneously with the **Defeat** screen and match duration.
9. **Step 9: Rematch Negotiation (US-08)**
   - Both Alice and Bob click **Request Rematch**.
   - Show that as soon as both agree, the server automatically selects a new challenge and triggers a fresh 3-2-1 countdown!
