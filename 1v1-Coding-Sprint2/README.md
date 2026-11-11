# ⚔️ 1v1 Coding Duel — Sprint 2

> **Sprint 2 Focus:** Coding Challenge and Match Logic  
> **Sprint Goal:** Both players receive the same challenge, run JavaScript tests safely in the browser, and play a timed match with hints and an authoritative result.

---

## 👥 Scrum Team Ownership

| Role | Team Member | Primary Responsibility |
|---|---|---|
| **Backend & Game Rules Architect** | **Brik Djalel** | Node.js + Express + Socket.IO: `game_start`, synchronized 3-2-1 countdown, server-authoritative timer, progressive hint dispatcher, first-to-solve win referee, draw on expiration, mid-game forfeit. |
| **Frontend & IDE Specialist** | **Djerbouaa Zakaria** | React 18 + CodeMirror 6 + Tailwind CSS: countdown overlay, split-screen duel workspace, JavaScript ES6 syntax highlighting, test feedback panel, live opponent progress bar, game-over modal. |
| **Execution Sandbox & QA Specialist** | **Arfaoui Mohamed Anis** | Web Worker sandboxed runner (`runner.js`), 2000ms safety timeout guard against infinite loops, 11-problem algorithmic bank (`problems.json`), Socket.IO event contract, automated E2E test suite. |

---

## 🚀 Quick Start & Installation

### 1. Prerequisites
- **Node.js**: v18+ (tested on v22)
- **npm**: v9+

### 2. Install Dependencies
```bash
cd 1v1-Coding-Sprint2
npm install
```

### 3. Build Frontend
```bash
npm run build
```

### 4. Start the Application
```bash
npm start
```
Open **[http://localhost:3000](http://localhost:3000)** in two browser tabs (or on two separate devices on the same local network) to test the real-time coding duel!

> **Vite Development Mode:** Run `npm run dev` for hot module replacement with proxying to backend on port 3000.

---

## 🧪 Automated Testing

Execute the comprehensive multi-client integration test suite:

```bash
npm test
```

This verifies:
1. **Problem Bank Catalog Validation:** Verifies all 11 challenges possess valid titles, difficulty tags, positive time limits, at least 2 progressive hints, starter functions, and unit tests (**US-05**).
2. **Web Worker Sandboxed Execution:** Validates that correct solutions pass 100% of unit tests, incorrect solutions are rejected with expected vs actual output, and syntax errors are caught cleanly (**US-06 & US-07**).
3. **Synchronized 3-2-1 Countdown:** Confirms both connected players simultaneously receive countdown ticks before entering the arena (**US-05**).
4. **Shared Problem Delivery:** Verifies both clients receive the identical algorithmic challenge and starter template (**US-05**).
5. **Server-Authoritative Clock:** Confirms server 1-second interval broadcasts authoritative timer ticks (**US-08**).
6. **Live Opponent Progress:** Confirms test execution updates the opponent's progress bar in real time (**US-07**).
7. **Atomic First-to-Solve Win Resolution:** Validates that the first player submitting 100% passing tests is atomically declared the winner, halting the match timer (**US-08**).
8. **Disconnection Forfeit Handling:** Validates that when a player disconnects mid-duel, the remaining player is awarded an immediate forfeit victory (**US-09**).
9. **Memory Disposal:** Ensures all interval timers and room memory are disposed cleanly.

---

## 📁 Sprint 2 File Structure

```
1v1-Coding-Sprint2/
├── server.js                  # Express HTTP server & Socket.IO initialization (Brik Djalel)
├── server/
│   ├── rooms.js               # In-memory room store & code generator (Brik Djalel)
│   ├── gameLogic.js           # Authoritative timer, hints, win referee & forfeit (Brik Djalel)
│   └── socketHandlers.js      # Socket event listeners & dispatchers (Brik Djalel)
├── problems.json              # 11 algorithmic challenges with verified unit tests (Arfaoui Mohamed Anis)
├── package.json               # Project manifest & npm scripts (Shared)
├── vite.config.js             # Vite bundler, Tailwind CSS & proxy config (Djerbouaa Zakaria)
├── index.html                 # HTML shell, fonts & meta tags (Djerbouaa Zakaria)
├── public/
│   └── runner.js              # Isolated Web Worker runner with console interception (Arfaoui Mohamed Anis)
├── docs/
│   ├── socket-events.md       # Complete Socket.IO event contract (Arfaoui Mohamed Anis)
│   └── test-cases.md          # Manual testing checklist & QA validation matrix (Arfaoui Mohamed Anis)
├── test/
│   └── sprint2.test.js        # Automated E2E multi-client integration test (Arfaoui Mohamed Anis)
└── src/
    ├── main.jsx               # React entry point (Djerbouaa Zakaria)
    ├── App.jsx                # React state machine & socket orchestrator (Djerbouaa Zakaria)
    ├── index.css              # Dark theme styling & animations (Djerbouaa Zakaria)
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
