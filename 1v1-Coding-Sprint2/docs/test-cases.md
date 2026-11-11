# 🧪 Sprint 2 Test Cases & QA Validation Matrix
**Responsible Member:** Arfaoui Mohamed Anis (Integration, Data, and Testing Developer)

This document formalizes the validation plan for **Sprint 2: Coding Challenge and Match Logic**, verifying user stories US-05 through US-09 across automated and manual test scenarios.

---

## Test Cases Summary Matrix

| ID | Story | Title | Description | Expected Outcome | Status |
|---|---|---|---|---|:---:|
| **TC-01** | US-05 | 2-Player Countdown | 2nd player connects to room | 3-second animated countdown starts simultaneously on both screens. | ✅ Passed |
| **TC-02** | US-05 | Problem Delivery | Countdown finishes | Both players receive the exact same problem description, starter code, and test cases. | ✅ Passed |
| **TC-03** | US-06 | CodeMirror 6 Editor | User writes code in editor | Syntax highlighting, line numbers, and bracket matching function smoothly. | ✅ Passed |
| **TC-04** | US-06 | Reset Template | Click "Reset" button | Editor restores initial starter code function signature (`function solve(...)`). | ✅ Passed |
| **TC-05** | US-06 | Keyboard Shortcut | Press `Ctrl + Enter` / `Cmd + Enter` | Triggers code execution identically to clicking the "Run & Test" button. | ✅ Passed |
| **TC-06** | US-06 | Correct Solution | User submits valid solution | All test cases pass with green badges and execution times in milliseconds. | ✅ Passed |
| **TC-07** | US-07 | Incorrect Solution | User submits wrong solution | Failed test cases display input, expected output, and actual output clearly. | ✅ Passed |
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

---

## Two-Tab Manual Review Script (Sprint 2 Demo)

1. Open `http://localhost:3000` in **Browser Tab 1** (Alice).
2. Enter nickname `Alice`, select `🟢 Easy (5m)`, and click **Create Room & Enter Lobby**.
3. Note the generated 6-character room code (e.g., `WU7RRV`).
4. Open `http://localhost:3000` in **Browser Tab 2** (Bob).
5. Enter nickname `Bob`, input code `WU7RRV`, and click **Join Duel Room**.
6. **Observe US-05 Countdown:**
   - Both tabs immediately display the full-screen synchronized countdown overlay: `3` -> `2` -> `1` -> `DUEL!`.
7. **Observe Shared Challenge:**
   - Both tabs load the exact same coding problem, description, example, and starter code.
8. **Demonstrate Code Execution & Test Feedback (US-06 & US-07):**
   - In Tab 2 (Bob), enter an incorrect solution: `return a - b;` and click **Run & Test**.
   - Notice red failure badge, input `[3, 5]`, expected `8`, and actual `-2`.
   - In Tab 1 (Alice), notice Bob's live progress bar does not advance.
9. **Demonstrate Infinite Loop Safety Guard:**
   - In Tab 2 (Bob), replace code with `while(true) {}` and click **Run & Test**.
   - Notice after 2000ms: an alert displays `Execution Timed Out (2.0s Limit)`, while the browser tab remains completely interactive and smooth.
10. **Demonstrate First-to-Solve Win (US-08):**
    - In Tab 1 (Alice), write the correct solution: `return a + b;` and press `Ctrl + Enter`.
    - All tests pass!
    - Alice receives the **VICTORY!** modal with confetti fireworks.
    - Bob receives the **DEFEAT** modal with match duration.
11. **Demonstrate Rematch:**
    - Both Alice and Bob click **Request Rematch**.
    - Notice both statuses update to ready, and a new 3-2-1 countdown automatically initiates with a new challenge!
