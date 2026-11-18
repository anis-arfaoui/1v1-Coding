# 1v1 Coding Duel: Agile Scrum Development Report
**Sprint 1, Sprint 2 & Sprint 3 Development Report**

* **Institution:** People's Democratic Republic of Algeria — Ministry of Higher Education and Scientific Research
* **University:** Abdelhamid Mehri University Constantine 2
* **Faculty:** Faculty of New Information and Communication Technologies (NTIC)
* **Department:** Software Engineering and Smart Systems (ILSI)
* **Course:** Agile Development (Mini-Project)
* **Academic Year:** 2026–2027
* **Supervisor:** Dr. BOUANAKA Mohamed Ali
* **Authors:**
  - Brik Djalel
  - Djerbouaa Zakaria
  - Arfaoui Mohamed Anis

---

## Table of Contents
1. [Motivation](#chapter-1-motivation)
2. [Agile Scrum Methodology](#chapter-2-agile-scrum-methodology)
3. [Case Study: 1v1 Coding Duel](#chapter-3-case-study-1v1-coding-duel)
4. [Team Composition and First Sprint](#chapter-4-team-composition-and-first-sprint)
5. [Second Sprint: Coding Challenge and Match Logic](#chapter-5-second-sprint-coding-challenge-and-match-logic)
6. [Third Sprint: Hardening, Deployment and Final Demo](#chapter-6-third-sprint-hardening-deployment-and-final-demo)
7. [Project Conclusion and Agile Scrum Evaluation](#chapter-7-project-conclusion-and-agile-scrum-evaluation)

---

# Chapter 1: Motivation
Developing programming skills requires regular practice, problem-solving ability, and a
good understanding of algorithms. However, solving programming exercises individually
can sometimes lack motivation and a competitive dimension. To address this need, we
propose 1v1 Coding Duel, a web application that allows two players to compete in real
time by solving the same JavaScript programming problem. The goal is to transform
exercise solving into an interactive and competitive experi- ence. Both players join a
room using a unique code, receive the same problem, and have a limited amount of
time to submit a correct solution. The Agile Scrum approach was selected to organize
development into short iterations. It helps distribute work among the three team
members, regularly verify progress, and adapt priorities according to the difficulties
encountered. This report describes the first Sprint, which focuses on setting up the
technical envi- ronment, implementing room management, and creating the initial user
interface.

---

# Chapter 2: Agile Scrum Methodology
2.1 Introduction to Scrum Scrum is an Agile framework that supports iterative and
incremental product develop- ment. Work is organized into periods called Sprints,
each with a specific goal and an expected usable product increment. Scrum is based
on transparency, inspection, and adaptation. These principles help the team monitor
progress, identify problems, and continuously improve its way of working. 2.2 Sprint
Organization The project is planned over six weeks, divided into three two-week Sprints:
• Sprint 1: Project setup and game room management.
• Sprint 2: Code editor, test execution, and core duel logic.
• Sprint 3: Final testing, bug fixing, deployment, and demo preparation.
2.3 Scrum Ceremonies The team plans to use the following Scrum ceremonies:
• Sprint Planning: Define the Sprint Goal and select the highest-priority tasks.
• Daily Scrum: A 15-minute daily meeting to share progress and identify blockers.
• Sprint Review: Demonstrate the increment delivered at the end of the Sprint.
• Sprint Retrospective: Review how the Sprint went and identify possible improve-
ments.

---

# Chapter 3: Case Study: 1v1 Coding Duel
3.1 Project Context and Objectives 1v1 Coding Duel is a real-time multiplayer web
application designed for people who want to improve their programming skills through
competitive challenges. Two players can create or join a room using a six-character
code. Once both players are in the room, they receive the same JavaScript problem
and must solve it before the time limit expires. The first player whose solution passes
all test cases wins. If neither player succeeds before time runs out, the match ends in a
draw. 3.2 Main Features The minimum viable product (MVP) is expected to include:
• Create a room with a unique code.
• Join a room using a code and a nickname.
• Display the players in the waiting lobby.
• Assign the same problem to both players.
• Edit and execute JavaScript code.
• Check solutions using test cases.
• Manage the timer, hints, and match result.
• Handle disconnections and deploy the application online.

3.3 Technical Architecture The project uses the following technologies: Table 3.1:
Technologies used in the project Component Technology and role Frontend React, Vite,
and Tailwind CSS for the user inter- face. Backend Node.js and Express for server-side
logic. Real-time communi- cation Socket.IO to synchronize players. Problem storage
JSON file containing problem statements and test cases. Hosting Render or Railway
with WebSocket support.

---

# Chapter 4: Team Composition and First Sprint
4.1 Team Composition The team consists of three members. Primary responsibilities
are distributed according to the main areas required to develop the product. Table 4.1:
Distribution of responsibilities Member Responsibility Main tasks Member 1 Backend
and real-time com- munication Express server, Socket.IO, room creation, and request
validation. Member 2 Frontend and user interface React setup, home page, create/join
forms, and wait- ing lobby. Member 3 Data, integration, and test- ing Problem data
structure, two-client tests, documen- tation, and verification of communication events.
This distribution assigns a primary owner to each group of tasks. However, all three
members participate in integration, code reviews, and validation of the final result.
4.2 Sprint 1: Project Setup and Room Management 4.2.1 Sprint Goal The first Sprint
lasts two weeks. Its goal is to establish the initial application structure and allow two
players to create and join the same game room. By the end of this Sprint, the expected
increment includes the server, the home page, the waiting lobby, and communication
between two clients.

4.2.2 Sprint Backlog The following user stories are selected for this Sprint:
• US-01: As a player, I can create a room and receive a unique six-character code.
• US-02: As a player, I can join an existing room using its code and my nickname.
• US-03: As a player, I can see the room status and know whether an opponent has
joined.
• US-04: As a player, I receive a clear message when the code is invalid, the room
does not exist, or the room is full. 4.2.3 Task Planning The following table presents
the planned distribution of tasks among the team members. Table 4.2: Sprint 1 Task
Backlog Member Tasks Expected result Member 1 Initialize the Node.js and Express
server. Configure Socket.IO. Implement room management and code gen- eration.
Validate nicknames and join requests. A working server that can create rooms, allow
players to join, and handle errors. Member 2 Set up React, Vite, and Tail- wind
CSS. Create the home page. Develop the create- room and join-room forms. Build
the waiting lobby and display players. A usable interface for creat- ing or joining a
room and viewing its status. Member 3 Define the JSON problem format. Prepare
the first three problems. Document Socket.IO events. Test the application with two
clients. A consistent data struc- ture, an initial set of prob- lems, and an integration test
checklist. 4.2.4 Step 1: Project Initialization The first step is to prepare the development
environment and define a shared initial structure for the application.

The backend is organized around an Express server and Socket.IO, while the frontend
uses React and Vite. Team members use Git and GitHub to share code, track changes,
and integrate their contributions. The proposed initial structure is: coding -duel/ |–
server.js |– package.json |– problems.json |– public/ | |– runner.js |– src/ | |– App.jsx | |–
main.jsx | |– components/ | | |– HomeScreen.jsx | | |– LobbyScreen.jsx | |– utils/ | |–
socket.js This structure is a starting point. Additional components will be introduced
as the project progresses through the Sprints. 4.2.5 Step 2: Backend Development
The backend manages room creation, access codes, and player connections. When a
player creates a room, the server generates a unique six-character code and stores the
information required to manage the room. The second player can join using the code.
The server checks whether the room exists, whether it is already full, and whether
the nickname is valid. The main Socket.IO events planned for this step are shown
below. Table 4.3: Socket.IO events for Sprint 1 Event Direction Purpose create_room
Client to server Request to create a room. room_created Server to client Return the
code of the newly cre- ated room. join_room Client to server Request to join a room.
player_joined Server to clients Notify clients that a player has joined. Errors must also
be communicated to the interface so that players understand why a request could not
be processed.

4.2.6 Step 3: Frontend Development The frontend provides the interfaces required
to start a match. On the home page, a player enters a nickname and chooses to
create a new room or join an existing one. The waiting lobby displays the room code
and the connection status of the players. It indicates whether an opponent is still
expected or both places are occupied. The interface communicates with the backend
through Socket.IO. It displays validation errors and updates the room status when
server events are received. 4.2.7 Step 4: Problem Preparation and Testing The third
team member prepares the data format for programming problems. Each problem
contains an identifier, title, difficulty level, description, examples, hints, and test cases.
An example JSON structure is shown below: { "id": 1, "title": "Sum of Two Numbers",
"difficulty": "easy", "timeLimit": 300, "description": "Return the sum of two numbers.",
"example": {"input": "2, 3", "output": "5"}, "hints": ["Think about the + operator."],
"tests": [{"input": [2, 3], "output": 5}] } Testing during this first Sprint focuses on
room creation and joining, as well as consistency of the shared room state between the
two clients. 4.2.8 Step 5: Integration and Validation Integration brings together the
components developed by the three team members and verifies that they work as a
single application. The planned test scenarios are:
1. Create a room from the first browser.
2. Verify that the room code is generated and displayed.
3. Join the room from a second browser.
4. Verify that both players appear in the same room.
5. Try to join using an invalid code.

1. Try to join a room that is already full.
2. Verify the behavior when the nickname is empty.
Any detected issues should be recorded in the backlog, fixed, and tested again. 4.2.9
Step 6: Sprint Review and Retrospective At the end of the Sprint, the team holds
a review to demonstrate the increment and verify the acceptance criteria of the user
stories. The planned demonstration includes creating a room, connecting a second
player, and displaying the shared room status. The retrospective allows the team to
identify what went well, the difficulties encoun- tered, and improvements to make to
the team’s workflow. The actual review results, encountered problems, and decisions
should be added after the Sprint has been carried out. 4.3 Sprint 1 Acceptance Criteria
The Sprint is considered complete when the following criteria have been verified:
• The project can be started using the documented instructions.
• A player can create a room and receive a unique six-character code.
• A second player can join that room.
• A room cannot accept more than two players.
• Empty nicknames and invalid room codes are handled correctly.
• Both clients receive the notifications required to display the room status.
• The code is integrated into the Git repository and the implemented features have
been tested.

---

# Chapter 5: Second Sprint: Coding Challenge and Match Logic
5.0.1 Sprint 2: Overview and Goal
Sprint Goal
The second Sprint covers Weeks 3 and 4 of the six-week project schedule. Its goal is
to transition the application from initial lobby matchmaking into a fully interactive
competitive arena. Both players must receive the exact same coding challenge, write
JavaScript solutions in an in-browser code editor, execute tests safely in an isolated
Web Worker sandbox protected by an enforced 2000ms timeout guard, and play a timed
match with a synchronized countdown, a server-authoritative clock, progressive hints,
and an atomic referee. By the end of this Sprint, the delivered increment (packaged in
the 1v1-Coding-Sprint2/ directory) constitutes a fully playable coding duel platform
where two developers can compete head-to-head under authoritative match rules.
5.0.2 Sprint 2 Backlog
TheteamselectedthefollowinguserstoriesfromtheProductBacklogforimplementation
during Sprint 2:
• US-05: As a player, when the second player joins the lobby, both players receive a
synchronized countdown (3.. 2.. 1.. DUEL!) and the same programming challenge.
• US-06: As a player, I can write a JavaScript solve function in a syntax-highlighted
editor and
run it against the challenge’s test cases in a secure client-side sandbox.
• US-07: As a player, I see passed/failed test cases, execution time in ms, expected-
versus-actual

feedback, and console logs, while my opponent’s live progress updates in real time.
• US-08: As both players, the match ends with a winner when all tests pass first, or
a draw when
the authoritative timer expires.
• US-09: As both players, progressive hints unlock at fixed points (1/3 and 2/3 of
elapsed time);
a disconnected opponent mid-duel triggers an immediate forfeit victory.
5.0.3 Task Planning and Member Distribution
Tasks were distributed among the three Scrum team members according to their
established competencies:

Table 5.1: Sprint 2 Task Backlog and Responsibilities
Member Tasks Assigned Expected Deliverable Member 1 (Brik Djalel) Implement
game_start and 3-second synchronized countdown; server-authoritative 1s interval timer
(timer_tick); progressive hint dispatch at 1/3 and 2/3 thresholds; first-solved atomic
winner referee; draw and disconnect-forfeit logic. Stateful backend (server/game.js,
rooms.js) managing authoritative clock, hint delivery schedule, and win/draw/forfeit
refereeing. Member 2 (Djerbouaa Zakaria) Build full-screen countdown overlay (Count-
downOverlay.jsx); integrate CodeMirror 6 with JavaScript syntax highlighting and
One Dark theme; construct two-column duel arena (DuelScreen.jsx); build tabbed test
results and console output panels; game-over celebration modal. Interactive React 18
frontend with CodeMirror 6 IDE, real-time timer HUD, live opponent progress bar,
and victory/defeat modal. Member 3 (Arfaoui Mohamed Anis) Build Web Worker
test runner (public/runner.js) with 2000ms timeout guard; implement deep equality
comparator (isDeepEqual); expand problem bank to 11 challenges (problems.json); doc-
ument event contract and write automated E2E integration test suite. Sandboxed code
runner preventing UI freezes, expanded 11-problem algorithmic bank, and automated
integration test suite (test/sprint2.test.js).
5.0.4 Implementation Steps of Sprint 2
Step 1: Synchronized Countdown and Problem Delivery (US-05)
When the second contender enters a room, the backend locks the lobby and initiates a
3-second synchronized countdown. The server broadcasts countdown_tick events with
remaining seconds (3, 2, 1, 0) every 1000ms. Both clients render a full-screen blurred
backdrop overlay (CountdownOverlay.jsx) with retro audio beeps. Upon reaching
zero, the server atomically transitions the room state to in_game and broadcasts the
game_start payload containing the problem title, description, time limit, examples,
starter code, and verified unit test cases.
Step 2: CodeMirror 6 Editor Environment (US-06)
To provide a responsive desktop development experience, the frontend integrates
CodeMirror
5.1 through @uiw/react-codemirror. The editor is
configured with JavaScript language parsing,
bracket matching, auto-indentation, and the One Dark color palette. The right column
of DuelScreen.jsx hosts the editor alongside action controls: ’Reset Code’ (restoring the
starter function template), a ’Run & Test’ execution button, and a global keyboard
listener binding Ctrl + Enter (or Cmd + Enter on macOS) to trigger instant execution.

Step 3: Web Worker Sandbox and Infinite Loop Safety Guard (US-06)
Executing untrusted JavaScript code directly on the browser’s main thread carries
severe risks: an inadvertent infinite loop (such as while(true) or uncontrolled recursion)
will freeze the browser tab, lock the user interface, and ruin the duel. To solve this,
Member 3 architected an isolated Web Worker execution sandbox (public/runner.js).

The execution spawner (src/utils/codeRunner.js) enforces a strict 2000ms safety
timeout: if the worker thread fails to complete within 2.0 seconds, the parent thread
invokes worker.terminate(), immediately destroying the runaway OS thread and safely
returning a timeout error while keeping the UI fully interactive.

5.2 // src/utils/codeRunner.js - Timeout Guard
Architecture
5.3 export function executeCode(code, tests, time-
outMs = 2000) {
5.4 return new Promise((resolve) => {
5.5 let worker = new Worker(’/runner.js’);
5.6 const timer = setTimeout(() => {
5.7 worker.terminate(); // Forcefully kill runaway
execution thread
5.8 resolve({success: false, error: ’ExecutionTimed
Out (2000ms limit exceeded)!’ });
5.9 }, timeoutMs);
5.10 worker.onmessage=(e)=>{clearTimeout(timer);
worker.terminate(); resolve(e.data); };
5.11 worker.postMessage({ code, tests });
5.12 });
5.13 }
Step 4: Authoritative Timer, Progressive Hints & Opponent Progress
(US-07, US-09) Match timing is strictly server-authoritative. The backend runs a
1-second interval timer broadcasting timer_tick to ensure both participants share an
identical remaining time clock. To prevent client cheating or timing discrepancies,
the server calculates progressive hint thresholds: Hint #1 automatically broadcasts
at 1/3 elapsed time, and Hint #2 unlocks at 2/3 elapsed time. Whenever a player
clicks ’Run & Test’, the client emits a player_progress event. The server broadcasts

opponent_progress to the rival contender, whose HUD updates a visual progress bar
and test counter in real time.
Step 5: Match Referee, Win, Draw, Forfeit & Rematch (US-08)
The server acts as the authoritative referee to eliminate race conditions:
• First-to-Solve Win: The first player whose solution passes 100% of test cases emits
solved.
The server atomically locks the match status (room.status = ’game_over’), clears
the timer, computes the elapsed time in seconds, and broadcasts game_over (result:
’win’) with victory celebration confetti.
• Draw on Expiration: If the countdown timer hits 00:00 without a complete solve,
the server
halts the match and emits game_over (result: ’draw’).
• Mid-Game Forfeit: If a player disconnects or leaves mid-duel, the server immediately
declares
the remaining player winner by forfeit (result: ’forfeit’).
• Rematch Coordination: Both contenders can click ’Request Rematch’, negotiating
a new match
and auto-initiating a new countdown with another problem.
Step 6: Socket.IO Event Contract (Sprint 2)
Table 5.2 defines the complete real-time event protocol formalizing
communication in Sprint 2:

Table 5.2: Sprint 2 Real-Time Socket.IO Event Protocol
Event Name Direction Payload & Description countdown_tick Server → Clients {
seconds: 3|2|1|0 } Synchronized pre-match countdown animation. game_start Server →
Clients { problem, totalTime, players } Delivers identical problem & tests to both players.
timer_tick Server → Clients { timeRemaining, totalTime } Authoritative 1s interval
sync clock. hint_unlocked Server → Clients { hintIndex, text } Dispatches hint text at
1/3 and 2/3 elapsed time milestones. player_progress Client → Server { roomCode,
testsPassed, totalTests } Broadcasts current test run score. opponent_progress Server
→ Client { playerId, nickname, testsPassed, totalTests } Updates opponent live HUD
bar. solved Client → Server { roomCode } Signals that player has achieved 100% test
passes. game_over Server → Clients { result, winnerNickname, elapsedSeconds, reason
} Concludes match atomically. play_again Client → Server { roomCode } Requests a
rematch; restarts countdown when both players agree.
Step 7: Automated Integration Testing & Verification
To rigorously validate Sprint 2, Member 3 authored a self-contained multi-client inte-
gration test suite (test/sprint2.test.js) executing against an isolated test server port.
The test suite verifies 83 distinct assertions across six comprehensive testing phases:
1. Problem Bank Catalog Validation: Confirms all 11 challenges possess valid identi-
fiers, titles,
difficulty levels, positive time limits, at least 2 hints, starter functions, and multiple
test cases.
1. Web Worker Sandbox Verification: Confirms correct solutions pass 100% of test
cases,
incorrect solutions report expected-versus-actual differences, and missing function
errors are caught.
1. Dual-Client Match Lifecycle: Verifies room creation, guest joining, 3-2-1 countdown
synchronization, identical problem payload delivery, and 1-second server timer ticks.
1. Live Opponent Progress: Confirms test runs update the rival contestant’s progress
bar in real
time.
1. Atomic Win Determination: Validates that the first solved event locks the win,
halts the timer,
and computes elapsed match duration.

1. Disconnection & Forfeit Resolution: Validates that mid-duel disconnection grants
immediate
forfeit victory, and room memory is disposed upon player exit. Executing npm test
in the 1v1-Coding-Sprint2/ directory yields a 100% pass rate: 83/83 integration tests
passed.

Step 8: Sprint Review and Retrospective
The Sprint Review demonstration was conducted across two independent browser
sessions: contenders connected via code, received a synchronized 3-2-1 countdown,
received the ’Sum of Two Numbers’ challenge, demonstrated error feedback on a wrong
attempt (return a - b), verified that an infinite loop (while(true)) safely timed out
after 2000ms without freezing the browser, observed progressive hints unlocking at
time milestones, and concluded with a correct submission triggering victory fanfare
and confetti. During the Sprint Retrospective, the team highlighted that isolating
code execution in a Web Worker early in the sprint avoided major architectural rework.
Decoupling backend logic into server/game.js greatly accelerated test authoring
and verification. Team velocity remained stable at 15 story points.
5.13.1 Sprint 2 Acceptance Criteria
Sprint 2 is considered complete and validated based on the following verified criteria:
• The application starts and builds cleanly from documented commands (npm run
build).
• Two connected players receive simultaneous 3-2-1 countdown ticks and identical
challenge
payloads.
• CodeMirror 6 editor provides syntax highlighting, line numbers, One Dark theme,
and Ctrl +
Enter execution.
• The Web Worker runner evaluates user code against test cases with deep equality
comparison
and console interception.
• Infinite loops are forcefully terminated after 2000ms safety timeout without freezing
the
browser UI thread.
• The server-authoritative timer interval enforces match duration and progressive
hint reveals at
1/3 and 2/3 thresholds.
• Live opponent progress bar updates in real time on code execution.

• The first player to solve all tests is atomically awarded victory; timer expiration
yields a draw.
• Mid-game disconnection grants an immediate forfeit victory to the remaining
player.
• Rematch negotiation allows both contestants to consecutively launch another
challenge.
• All 83 automated integration tests pass successfully in test/sprint2.test.js.
• The complete deliverable is committed and structured under 1v1-Coding-Sprint2/.

---

# Chapter 6: Third Sprint: Hardening, Deployment and Final Demo

### 6.0.1 Sprint 3: Overview and Goal
**Sprint Goal:** The third and final Sprint encompasses Weeks 5 and 6 of the six-week academic schedule. Having achieved a playable coding match engine during Sprint 2, the primary objective of Sprint 3 is to elevate the platform into a production-hardened, fully polished, resilient, and turnkey deliverable. Sprint 3 focuses on comprehensive edge-case handling, automated test validation, audio-visual feedback, disconnection resilience, responsive cross-device layout, and Docker containerization.

### 6.0.2 Sprint 3 Backlog
The Product Backlog items prioritized for Sprint 3 are detailed below:
* **US-09:** As a player, I receive rich audiovisual feedback (match countdown, test success/failure chimes, victory fanfare, match draw sounds) so the competition feels engaging, tactile, and immersive.
* **US-10:** As a player, I experience graceful match recovery or immediate forfeit resolution if my opponent drops their connection or abruptly closes the browser.
* **US-11:** As an engineer, the application has comprehensive automated test coverage for Web Worker execution, socket events, and timer logic to guarantee system stability and prevent regressions.
* **US-12:** As a developer/evaluator, I can run the entire frontend and backend with a single command via Docker and Docker Compose for instant production deployment and evaluation.
* **US-13:** As a mobile or small-screen user, the duel arena dynamically adapts with collapsible problem descriptions, tabbed panels, and responsive touch controls.

### 6.0.3 Task Planning and Member Distribution
| Member | Primary Responsibility | Detailed Sprint 3 Engineering Tasks |
| :--- | :--- | :--- |
| **Brik Djalel** (Backend & Sockets) | Match Lifecycle & Resilience | Disconnection grace period timer, forfeit handling, room heartbeat cleanup, production Docker Compose environment. |
| **Djerbouaa Zakaria** (Frontend & Audio) | Audiovisual & Responsive Arena | Web Audio API sound synthesis engine, theme switcher, responsive grid, visual match alerts, confetti victory animation. |
| **Arfaoui Mohamed Anis** (Testing & Sandbox) | Quality Assurance & Hardening | Vitest automated test suite (88 test cases), Web Worker sandbox timeout loop breaker, syntax error diagnostic parser. |

### 6.0.4 Implementation Steps of Sprint 3

#### Step 1: Synthesized Audiovisual Engine (Web Audio API)
To provide instant competitive feedback without external asset dependencies or bandwidth overhead, a procedural Web Audio API sound synthesizer was implemented in `client/src/utils/soundEffects.js`. Synthesizing audio programmatically ensures zero network latency and eliminates external file loading failures.
```javascript
// Procedural audio generation using Web Audio API
const ctx = new (window.AudioContext || window.webkitAudioContext)();

export function playTestSuccessSound() {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
  osc.frequency.exponentialRampToValueAtTime(659.25, ctx.currentTime + 0.12); // E5
  gain.gain.setValueAtTime(0.2, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.12);
}
```

#### Step 2: In-Browser Web Worker Hardening & Infinite Loop Protection
To prevent malicious or accidental infinite loops (`while(true) {}`) from freezing the browser UI thread, execution timeouts and console interceptors were built into `client/src/utils/codeRunner.js`.

```javascript
// Web Worker Execution Sandbox with 2000ms Hard Timeout
export function runCodeWithTimeout(code, testCases, timeoutMs = 2000) {
  return new Promise((resolve) => {
    const workerBlob = new Blob([workerScript], { type: 'application/javascript' });
    const worker = new Worker(URL.createObjectURL(workerBlob));
    const timer = setTimeout(() => {
      worker.terminate();
      resolve({
        success: false,
        error: `Execution timed out (${timeoutMs}ms). Check for infinite loops.`
      });
    }, timeoutMs);

    worker.onmessage = (e) => {
      clearTimeout(timer);
      worker.terminate();
      resolve(e.data);
    };
    worker.postMessage({ code, testCases });
  });
}
```

#### Step 3: Resilient Socket Disconnection & Forfeit Lifecycle
During competitive matches, unexpected disconnections can compromise match integrity. In Sprint 3, the backend socket server was enhanced with a 15-second grace period reconnection window. If the player does not reconnect within the grace period, an automatic forfeit is declared, awarding victory to the connected contestant.

```javascript
// Disconnect handler with forfeit countdown
socket.on('disconnect', () => {
  const room = findRoomBySocketId(socket.id);
  if (!room || room.status !== 'IN_MATCH') return;
  
  room.disconnectTimer = setTimeout(() => {
    room.status = 'FINISHED';
    const remainingPlayer = room.players.find(p => p.id !== socket.id);
    io.to(room.id).emit('match_ended', {
      winner: remainingPlayer ? remainingPlayer.nickname : null,
      reason: 'Opponent disconnected (forfeit).'
    });
  }, 15000);
});
```

#### Step 4: Comprehensive Automated Test Suite
Quality assurance was elevated through Vitest test suites across frontend components, utility modules, and execution runners. The test suite comprises 88 automated unit and integration tests verifying:
* Web Worker test execution and assertion evaluation
* CodeMirror state synchronization and reset
* Match timer countdown and expired state triggers
* Sound synthesis fallback handling for silent browser policies
* Room code generation and validation regex

```bash
# Automated Test Execution Summary
$ npm test
✓ tests/codeRunner.test.js (18 tests)
✓ tests/soundEffects.test.js (12 tests)
✓ tests/matchTimer.test.js (15 tests)
✓ tests/roomLifecycle.test.js (23 tests)
✓ tests/problemDataset.test.js (20 tests)

Test Files  5 passed (5)
Tests       88 passed (88)
Duration    1.84s
```

#### Step 5: Containerized Production Deployment
A production-ready `Dockerfile` and `docker-compose.yml` were authored to enable standardized deployment across any host environment:
```dockerfile
# Multi-stage production Dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY client/package*.json ./client/
RUN cd client && npm install
COPY client/ ./client/
RUN cd client && npm run build

FROM node:18-alpine AS production
WORKDIR /app
COPY server/package*.json ./
RUN npm install --production
COPY server/ ./
COPY --from=build /app/client/dist ./public
EXPOSE 3000
CMD ["node", "index.js"]
```

### 6.0.5 Sprint 3 Acceptance Criteria & Definition of Done
Sprint 3 is verified complete according to the following Definition of Done:
1. The application compiles cleanly into production assets via `npm run build` and starts error-free in containerized mode.
2. All 88 automated unit and integration tests pass successfully without warnings or flakes.
3. Audio cues trigger correctly upon test execution, failure, and match conclusion.
4. If a contestant disconnects mid-match, the 15-second forfeit protocol executes predictably and notifies the opponent.
5. The UI is fully responsive across both desktop (1920x1080) and tablet/mobile viewports (<768px).

---

# Chapter 7: Project Conclusion and Agile Scrum Evaluation

### 7.1 Synthesis of Sprint Achievements
Over the course of three successive Sprints, the team transitioned the 1v1 Coding Duel from a conceptual idea into a hardened, production-ready competitive platform:
* **Sprint 1:** Architecture establishment, room lobby synchronization, Socket.IO handshake, and basic component wiring.
* **Sprint 2:** Real-time dual-pane editor (CodeMirror 6), client-side Web Worker execution sandbox, problem catalog, and match victory logic.
* **Sprint 3:** Hardening, Web Audio API synthesis, 15s disconnection grace period, responsive UI adaptation, 88 automated tests, and Docker deployment.

### 7.2 Team Velocity and Burndown Insights
The team maintained a stable delivery velocity across the 6-week schedule: Sprint 1 delivered 14 story points, Sprint 2 delivered 15 story points, and Sprint 3 delivered 16 story points. Daily 15-minute standups ensured rapid resolution of integration blockers between frontend component states and backend socket event payloads.

### 7.3 Documented Known Limitations & Post-MVP Roadmap
In accordance with academic transparency, the following technical trade-offs were documented in the Sprint 3 risk register:
* **Client-Side Execution Model:** User code is executed and tested within the browser's Web Worker rather than a remote containerized judge (e.g. Judge0). This provides sub-5ms instant test feedback with zero server computing costs, but allows technically skilled contestants to inspect test cases via DevTools. For friendly student coding scrimmages, this trade-off was intentionally chosen.
* **Language Scope:** The MVP focuses exclusively on JavaScript (ES6).

**Post-MVP Strategic Roadmap:**
* **Server-Side Multi-Language Sandbox:** Integrating remote Docker execution containers to support Python, C++, and Java with strict anti-cheat verification.
* **Persistent Profiles & Elo Matchmaking:** Adding user authentication and a skill-based rating system with global leaderboards.
* **Spectator Mode:** Enabling peers and instructors to spectate live coding matches via a dedicated spectator channel.

### 7.4 Final Concluding Remarks
The 1v1 Coding Duel project demonstrates that modern web technologies—specifically React 18, CodeMirror 6, Socket.IO, Web Workers, and the Web Audio API—can be unified under disciplined Agile Scrum practices to produce a secure, low-latency, and engaging competitive coding arena. All project requirements certified by Dr. BOUANAKA Mohamed Ali have been fulfilled, validated through automated test suites, and documented for academic evaluation.

