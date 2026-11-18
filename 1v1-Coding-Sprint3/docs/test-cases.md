# 🧪 Sprint 3 Test Cases & QA Validation Matrix
**Responsible Member:** Arfaoui Mohamed Anis (Execution Sandbox & QA Specialist)

This document formalizes the validation plan for **Sprint 3: Hardening, Deployment and Final Demo**, verifying user stories **US-10 through US-12** alongside the complete regression suite (US-01 through US-09) across automated and manual test scenarios.

---

## Test Cases Summary Matrix

| ID | Story | Title | Description | Expected Outcome | Status |
|---|---|---|---|---|:---:|
| **TC-01** | US-01 | Room Creation | Host inputs nickname and clicks Create | Unique 6-character room code generated without ambiguous characters. | ✅ Passed |
| **TC-02** | US-02 | Join via Room Code | Guest enters 6-character code | Successfully connects to lobby; both player slots render. | ✅ Passed |
| **TC-03** | US-04 | Room Capacity Guard | 3rd player attempts to join full room | Server emits `ROOM_FULL` error; connection cleanly rejected. | ✅ Passed |
| **TC-04** | US-04 | Invalid Code Rejection | User inputs non-existent room code | Clear error alert displays; user remains on Home screen. | ✅ Passed |
| **TC-05** | US-05 | 2-Player Countdown | 2nd player connects to room | 3-second animated countdown starts simultaneously on both screens. | ✅ Passed |
| **TC-06** | US-05 | Shared Problem Delivery | Countdown finishes | Both players receive the exact same problem description, starter code, and test cases. | ✅ Passed |
| **TC-07** | US-06 | CodeMirror 6 Editor | User writes code in editor | Syntax highlighting, line numbers, and bracket matching function smoothly. | ✅ Passed |
| **TC-08** | US-06 | Infinite Loop Guard | Code contains `while(true)` | Worker terminates after 2000ms safety timeout; page remains responsive. | ✅ Passed |
| **TC-09** | US-07 | Console Interception | Code includes `console.log('val')` | Intercepted messages are printed in the Console Output terminal tab. | ✅ Passed |
| **TC-10** | US-07 | Opponent Live Progress | Player passes 3 of 5 tests | Opponent's screen updates the progress bar and test count in real time. | ✅ Passed |
| **TC-11** | US-08 | First-to-Solve Win | Player passes 100% of tests | Server declares that player the winner; celebration modal and confetti trigger. | ✅ Passed |
| **TC-12** | US-08 | Atomic Win Resolution | Near-simultaneous solves | Only the first received solve event is awarded the win; subsequent solves are ignored. | ✅ Passed |
| **TC-13** | US-08 | Server Authoritative Timer | Match in progress | Countdown clock updates every second, driven exclusively by server `timer_tick`. | ✅ Passed |
| **TC-14** | US-08 | Match Draw on Expiration | Timer hits `00:00` | Server emits `game_over` with `result: 'draw'`; draw modal displays to both. | ✅ Passed |
| **TC-15** | US-09 | Progressive Hint 1 | Elapsed time reaches 1/3 | Hint #1 unlocks automatically on both screens with chime. | ✅ Passed |
| **TC-16** | US-09 | Progressive Hint 2 | Elapsed time reaches 2/3 | Hint #2 unlocks automatically on both screens with chime. | ✅ Passed |
| **TC-17** | US-09 | Mid-Game Forfeit | Opponent closes tab or disconnects | Remaining player is immediately declared winner by forfeit. | ✅ Passed |
| **TC-18** | US-08 | Rematch Negotiation | Both players click "Request Rematch" | Server picks a new problem and launches a new 3-2-1 countdown. | ✅ Passed |
| **TC-19** | US-10 | Health Monitoring API | Query `GET /api/health` | Returns `200 OK` with system uptime, active rooms, problem count, and memory stats. | ✅ Passed |
| **TC-20** | US-11 | Memory Disposal & Teardown | Room empties or finishes | Active interval timers are cleared; room record is cleanly deleted from memory. | ✅ Passed |

---

## Two-Device Exploratory Testing Protocol (Sprint 3 Release)

1. **Host on Device A (e.g. Laptop / Desktop):**
   - Open the application URL (or local network IP: `http://<IP>:3000`).
   - Enter nickname `Alice`, select `🟢 Easy (5m)`, and click **Create Room & Enter Lobby**.
   - Note the generated 6-character room code (e.g., `WU7RRV`).
2. **Join on Device B (e.g. Phone / Second Computer):**
   - Open `http://<IP>:3000` (or click direct invite link `http://<IP>:3000?join=WU7RRV`).
   - Enter nickname `Bob` and join.
3. **Verify Synchronized Countdown:**
   - Both devices simultaneously display the synchronized 3-2-1-DUEL countdown overlay.
4. **Verify Simultaneous Challenge:**
   - Both devices load identical algorithmic problems and server-controlled clock.
5. **Verify Live Opponent Progress:**
   - Run a partially correct solution on Device B. Verify Device A's opponent progress bar updates in real time.
6. **Verify First-to-Solve Win & Rematch:**
   - Complete the solution on Device A. Verify Device A displays Victory confetti and Device B displays Defeat banner.
   - Click "Request Rematch" on both devices; verify a fresh problem loads with a new countdown.

---

## Documented Known Limitations (Sprint 3 Evaluation)

1. **Client-Side Worker Execution Model:**  
   Code is executed and validated in the contestant's browser Web Worker rather than a sandboxed remote server container (e.g. Docker / Judge0). While this provides instantaneous sub-5ms feedback with zero server computing costs, a technically skilled user could inspect test cases in browser DevTools. For academic and friendly competitive use cases, this architecture was deliberately chosen for speed and simplicity.
2. **JavaScript Only:**  
   The platform focuses exclusively on JavaScript (ES6) algorithmic challenges. Multi-language support (Python, C++) is identified as a post-MVP roadmap item.
