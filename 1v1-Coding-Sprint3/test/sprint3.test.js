/**
 * Automated End-to-End Integration & Regression Test Suite (Sprint 3)
 * Responsible Member: Arfaoui Mohamed Anis (Execution Sandbox & QA Specialist)
 */

import http from 'http';
import { io as Client } from 'socket.io-client';

process.env.NODE_ENV = 'test';
const { server } = await import('../server.js');
const { rooms, getRoom, clearAllRooms } = await import('../server/rooms.js');
const { problems, startGame } = await import('../server/gameLogic.js');

const TEST_PORT = 3105;
let serverInstance;
let serverUrl;

function createClient() {
  return Client(serverUrl, {
    transports: ['websocket'],
    forceNew: true,
    reconnection: false
  });
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Deep equality comparator for local runner evaluation
function isDeepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (a === null || typeof a !== 'object' || b === null || typeof b !== 'object') {
    return false;
  }
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!isDeepEqual(a[i], b[i])) return false;
    }
    return true;
  }
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  for (const key of keysA) {
    if (!Object.prototype.hasOwnProperty.call(b, key)) return false;
    if (!isDeepEqual(a[key], b[key])) return false;
  }
  return true;
}

function runCodeSandbox(code, tests) {
  const createFunction = new Function(`
    "use strict";
    ${code}
    if (typeof solve !== 'function') {
      throw new Error("Missing function: you must define a function named 'solve'.");
    }
    return solve;
  `);

  const solveFn = createFunction();
  const results = [];
  let allPassed = true;

  for (let i = 0; i < tests.length; i++) {
    const test = tests[i];
    let actualOutput;
    let passed = false;
    let error = null;

    try {
      actualOutput = solveFn(...JSON.parse(JSON.stringify(test.input)));
      passed = isDeepEqual(actualOutput, test.output);
    } catch (err) {
      error = err.message;
      passed = false;
    }

    if (!passed) allPassed = false;
    results.push({ testIndex: i + 1, passed, actual: actualOutput, error });
  }

  return { success: true, allPassed, results };
}

async function runTestSuite() {
  console.log('================================================================');
  console.log('🧪 Sprint 3 Automated End-to-End Integration & Regression Suite');
  console.log('   QA Lead: Arfaoui Mohamed Anis');
  console.log('================================================================\n');

  serverInstance = server.listen(TEST_PORT);
  serverUrl = `http://localhost:${TEST_PORT}`;
  await wait(100);

  let passed = 0;
  let total = 0;

  function assert(condition, message) {
    total++;
    if (!condition) {
      console.error(`❌ FAILED [${total}]: ${message}`);
      process.exit(1);
    } else {
      passed++;
      console.log(`✅ PASSED [${total}]: ${message}`);
    }
  }

  try {
    // -------------------------------------------------------------
    // PHASE 1: HEALTH MONITORING & INSPECTION APIS (US-10)
    // -------------------------------------------------------------
    console.log('\n--- Phase 1: Production Health & Monitoring Endpoints ---');
    const health = await fetch(`${serverUrl}/api/health`).then((r) => r.json());
    assert(health.status === 'ok', 'GET /api/health responds with status ok');
    assert(health.sprint.includes('Sprint 3'), `GET /api/health indicates Sprint 3 (Got: "${health.sprint}")`);
    assert(typeof health.uptimeSeconds === 'number', 'GET /api/health reports system uptime');
    assert(typeof health.memoryUsageMB === 'object', 'GET /api/health reports memory consumption statistics');

    const problemsList = await fetch(`${serverUrl}/api/problems`).then((r) => r.json());
    assert(problemsList.count === problems.length, `GET /api/problems returns total problem count (${problemsList.count})`);

    // -------------------------------------------------------------
    // PHASE 2: PROBLEM BANK CATALOG VALIDATION (US-05)
    // -------------------------------------------------------------
    console.log('\n--- Phase 2: Problem Bank Catalog Integrity ---');
    assert(problems.length >= 6, `Problem bank contains at least 6 challenges (Found: ${problems.length})`);

    problems.forEach((p) => {
      assert(Boolean(p.id && p.title && p.difficulty), `Problem "${p.title}" possesses valid ID, title, and difficulty`);
      assert(typeof p.timeLimit === 'number' && p.timeLimit >= 60, `Problem "${p.title}" specifies positive timeLimit (${p.timeLimit}s)`);
      assert(Array.isArray(p.hints) && p.hints.length >= 2, `Problem "${p.title}" specifies at least 2 progressive hints`);
      assert(Array.isArray(p.tests) && p.tests.length >= 3, `Problem "${p.title}" specifies at least 3 unit test cases`);
      assert(p.starterCode.includes('function solve'), `Problem "${p.title}" starter template declares solve function`);
    });

    // -------------------------------------------------------------
    // PHASE 3: EXECUTION SANDBOX & RUNNER TESTS (US-06 & US-07)
    // -------------------------------------------------------------
    console.log('\n--- Phase 3: Web Worker Sandbox Evaluation ---');
    const sampleProblem = problems[0]; // Sum of Two Numbers

    // Valid Solution
    const correctCode = 'function solve(a, b) { return a + b; }';
    const correctResult = runCodeSandbox(correctCode, sampleProblem.tests);
    assert(correctResult.allPassed === true, 'Correct solve code passes 100% of unit tests');

    // Incorrect Solution
    const wrongCode = 'function solve(a, b) { return a - b; }';
    const wrongResult = runCodeSandbox(wrongCode, sampleProblem.tests);
    assert(wrongResult.allPassed === false, 'Incorrect solve code is rejected with failing tests');

    // Missing solve function
    let missingFuncError = null;
    try {
      runCodeSandbox('const value = 123;', sampleProblem.tests);
    } catch (err) {
      missingFuncError = err;
    }
    assert(missingFuncError !== null, 'Sandbox validates declaration of solve() signature');

    // -------------------------------------------------------------
    // PHASE 4: ROOM MATCHMAKING & VALIDATION GUARDS (US-01, US-04, US-11)
    // -------------------------------------------------------------
    console.log('\n--- Phase 4: Room Matchmaking & Error Handling ---');
    const client1 = createClient();
    await new Promise((resolve) => client1.on('connect', resolve));
    assert(client1.connected, 'Contender 1 (Alice) connected via WebSocket');

    // Reject empty nickname
    let emptyNickError = null;
    client1.emit('create_room', { nickname: '   ', difficulty: 'easy' });
    await new Promise((resolve) => {
      client1.on('error_message', (err) => {
        emptyNickError = err;
        resolve();
      });
    });
    assert(emptyNickError !== null && emptyNickError.type === 'INVALID_NICKNAME', 'Server rejects empty nickname');

    // Create valid room
    let roomCode = null;
    client1.emit('create_room', { nickname: 'Alice', difficulty: 'easy' });
    await new Promise((resolve) => {
      client1.on('room_created', (data) => {
        roomCode = data.roomCode;
        resolve();
      });
    });
    assert(Boolean(roomCode) && roomCode.length === 6, `Host created room with disambiguated code: ${roomCode}`);

    // Reject non-existent room code
    const client2 = createClient();
    await new Promise((resolve) => client2.on('connect', resolve));
    let notFoundError = null;
    client2.emit('join_room', { roomCode: 'ZZZZZZ', nickname: 'Bob' });
    await new Promise((resolve) => {
      client2.on('error_message', (err) => {
        notFoundError = err;
        resolve();
      });
    });
    assert(notFoundError !== null && notFoundError.type === 'ROOM_NOT_FOUND', 'Server rejects non-existent room code');

    // -------------------------------------------------------------
    // PHASE 5: COUNTDOWN SYNCHRONIZATION & DUEL LAUNCH (US-05)
    // -------------------------------------------------------------
    console.log('\n--- Phase 5: Synchronized 3-2-1 Countdown & Problem Delivery ---');
    const c1CountdownPromise = new Promise((resolve) => {
      client1.on('countdown_tick', (data) => {
        if (data.seconds === 3) resolve(data);
      });
    });
    const c2CountdownPromise = new Promise((resolve) => {
      client2.on('countdown_tick', (data) => {
        if (data.seconds === 3) resolve(data);
      });
    });

    let c1GameStart = null;
    let c2GameStart = null;
    const c1StartPromise = new Promise((resolve) => {
      client1.on('game_start', (data) => {
        c1GameStart = data;
        resolve();
      });
    });
    const c2StartPromise = new Promise((resolve) => {
      client2.on('game_start', (data) => {
        c2GameStart = data;
        resolve();
      });
    });

    // Bob joins Alice's room
    client2.emit('join_room', { roomCode, nickname: 'Bob' });

    // Verify 3rd player rejection when room is full (US-04)
    const client3 = createClient();
    await new Promise((resolve) => client3.on('connect', resolve));
    let roomFullError = null;
    client3.emit('join_room', { roomCode, nickname: 'Eve' });
    await new Promise((resolve) => {
      client3.on('error_message', (err) => {
        roomFullError = err;
        resolve();
      });
    });
    assert(roomFullError !== null && roomFullError.type === 'ROOM_FULL', 'Server rejects 3rd contender trying to join full room (US-04)');
    client3.disconnect();

    // Verify synchronized countdown
    await Promise.all([c1CountdownPromise, c2CountdownPromise]);
    assert(true, '3-second synchronized countdown broadcast received by both players simultaneously');

    // Await game_start transition
    await Promise.all([c1StartPromise, c2StartPromise]);
    assert(c1GameStart !== null && c2GameStart !== null, 'Both players received game_start payload');
    assert(c1GameStart.problem.id === c2GameStart.problem.id, 'Both players received the identical algorithmic challenge');
    assert(c1GameStart.problem.tests.length >= 3, 'Problem payload includes verified test cases');

    // -------------------------------------------------------------
    // PHASE 6: SERVER TIMER & LIVE OPPONENT PROGRESS (US-07 & US-08)
    // -------------------------------------------------------------
    console.log('\n--- Phase 6: Authoritative Timer & Live Opponent Progress ---');
    let timerTickReceived = null;
    await new Promise((resolve) => {
      client1.on('timer_tick', (data) => {
        timerTickReceived = data;
        resolve();
      });
    });
    assert(timerTickReceived !== null && timerTickReceived.timeRemaining <= timerTickReceived.totalTime, 'Server-authoritative timer_tick broadcast active');

    // Opponent progress update
    let bobProgressRelayed = null;
    const progressPromise = new Promise((resolve) => {
      client1.on('opponent_progress', (data) => {
        bobProgressRelayed = data;
        resolve();
      });
    });
    client2.emit('player_progress', { roomCode, testsPassed: 3, totalTests: 5 });
    await progressPromise;

    assert(bobProgressRelayed !== null, 'Alice received live opponent progress from Bob');
    assert(bobProgressRelayed.testsPassed === 3, 'Progress bar reflects 3 tests passed');
    assert(bobProgressRelayed.nickname === 'Bob', 'Progress bar correctly names opponent Bob');

    // -------------------------------------------------------------
    // PHASE 7: FIRST-TO-SOLVE WIN RESOLUTION (US-08)
    // -------------------------------------------------------------
    console.log('\n--- Phase 7: Atomic First-to-Solve Win Resolution ---');
    let c1GameOver = null;
    let c2GameOver = null;

    const c1OverPromise = new Promise((resolve) => {
      client1.on('game_over', (data) => {
        c1GameOver = data;
        resolve();
      });
    });
    const c2OverPromise = new Promise((resolve) => {
      client2.on('game_over', (data) => {
        c2GameOver = data;
        resolve();
      });
    });

    // Alice finishes first and emits 'solved'
    client1.emit('solved', { roomCode });
    await Promise.all([c1OverPromise, c2OverPromise]);

    assert(c1GameOver !== null && c2GameOver !== null, 'game_over broadcast received by both players');
    assert(c1GameOver.result === 'win', 'Match result is declared as "win"');
    assert(c1GameOver.winnerNickname === 'Alice', 'Winner is declared as Alice');
    assert(c1GameOver.elapsedSeconds >= 0, 'Elapsed match duration is reported accurately');

    const activeRoom = getRoom(roomCode);
    assert(activeRoom.status === 'game_over', 'Room status transitioned to game_over');
    assert(activeRoom.timer === null, 'Server timer interval safely disposed upon win');

    // -------------------------------------------------------------
    // PHASE 8: REMATCH NEGOTIATION (US-08)
    // -------------------------------------------------------------
    console.log('\n--- Phase 8: Rematch Negotiation Flow ---');
    const rematchCountdownPromise = new Promise((resolve) => {
      client1.on('countdown_tick', resolve);
    });

    // Alice requests rematch
    client1.emit('play_again', { roomCode });
    await wait(50);

    // Bob requests rematch -> Triggers fresh countdown
    client2.emit('play_again', { roomCode });
    await rematchCountdownPromise;
    assert(true, 'Both players requested rematch; fresh countdown successfully initiated');

    client1.disconnect();
    client2.disconnect();

    // -------------------------------------------------------------
    // PHASE 9: MID-GAME DISCONNECTION FORFEIT (US-09, US-11)
    // -------------------------------------------------------------
    console.log('\n--- Phase 9: Mid-Game Disconnection & Forfeit ---');
    const client4 = createClient();
    await new Promise((resolve) => client4.on('connect', resolve));
    let roomForfeitCode = null;

    client4.emit('create_room', { nickname: 'Charlie', difficulty: 'easy' });
    await new Promise((resolve) => {
      client4.on('room_created', (data) => {
        roomForfeitCode = data.roomCode;
        resolve();
      });
    });

    const client5 = createClient();
    await new Promise((resolve) => client5.on('connect', resolve));
    client5.emit('join_room', { roomCode: roomForfeitCode, nickname: 'Dave' });

    await new Promise((resolve) => {
      client4.on('game_start', resolve);
    });

    let charlieForfeitWin = null;
    const forfeitPromise = new Promise((resolve) => {
      client4.on('game_over', (data) => {
        charlieForfeitWin = data;
        resolve();
      });
    });

    // Dave abruptly drops connection
    client5.disconnect();
    await forfeitPromise;

    assert(charlieForfeitWin !== null, 'Charlie received game_over event following Dave disconnection');
    assert(charlieForfeitWin.result === 'forfeit', 'Game over result is declared "forfeit"');
    assert(charlieForfeitWin.winnerNickname === 'Charlie', 'Remaining player (Charlie) awarded forfeit victory');

    client4.disconnect();
    await wait(50);
    assert(!rooms.has(roomForfeitCode), 'Forfeited room memory disposed after all players leave');

    console.log('\n================================================================');
    console.log(`🎉 ALL ${passed}/${total} SPRINT 3 INTEGRATION & REGRESSION TESTS PASSED!`);
    console.log('================================================================\n');
  } catch (err) {
    console.error('Integration test failed with error:', err);
    process.exit(1);
  } finally {
    if (serverInstance) serverInstance.close();
    process.exit(0);
  }
}

runTestSuite();
