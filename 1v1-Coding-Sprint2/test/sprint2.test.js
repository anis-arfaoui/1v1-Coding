/**
 * Automated End-to-End Integration Test Suite (Sprint 2)
 * Responsible Member: Arfaoui Mohamed Anis (Execution Sandbox & QA Specialist)
 */

import http from 'http';
import { io as Client } from 'socket.io-client';

process.env.NODE_ENV = 'test';
const { server } = await import('../server.js');
const { rooms, getRoom } = await import('../server/rooms.js');
const { problems, startGame } = await import('../server/gameLogic.js');

const TEST_PORT = 3103;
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
  console.log('🧪 Sprint 2 Automated Multi-Client Integration & QA Test Suite');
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
    // PHASE 1: PROBLEM BANK VALIDATION (US-05)
    // -------------------------------------------------------------
    console.log('\n--- Phase 1: Problem Bank Catalog Validation ---');
    assert(problems.length >= 6, `Problem bank has at least 6 challenges (Found: ${problems.length})`);

    problems.forEach((p) => {
      assert(Boolean(p.id && p.title && p.difficulty), `Problem "${p.title}" has valid metadata`);
      assert(typeof p.timeLimit === 'number' && p.timeLimit >= 60, `Problem "${p.title}" has valid timeLimit (${p.timeLimit}s)`);
      assert(Array.isArray(p.hints) && p.hints.length >= 2, `Problem "${p.title}" provides at least 2 progressive hints`);
      assert(Array.isArray(p.tests) && p.tests.length >= 3, `Problem "${p.title}" provides at least 3 unit test cases`);
      assert(p.starterCode.includes('function solve'), `Problem "${p.title}" starter code declares solve function`);
    });

    // -------------------------------------------------------------
    // PHASE 2: CODE RUNNER & SANDBOX EVALUATION (US-06 & US-07)
    // -------------------------------------------------------------
    console.log('\n--- Phase 2: Sandbox & Code Runner Verification ---');
    const sumProblem = problems.find((p) => p.id === 'sum-two-numbers') || problems[0];

    // Correct solution
    const correctCode = 'function solve(a, b) { return a + b; }';
    const correctResult = runCodeSandbox(correctCode, sumProblem.tests);
    assert(correctResult.allPassed === true, 'Correct solve code passes 100% of problem test cases');

    // Incorrect solution
    const wrongCode = 'function solve(a, b) { return a - b; }';
    const wrongResult = runCodeSandbox(wrongCode, sumProblem.tests);
    assert(wrongResult.allPassed === false, 'Incorrect solve code correctly fails unit tests');
    assert(wrongResult.results.some((r) => !r.passed), 'Failed test returns individual test failure status');

    // Syntax/missing function error
    let missingFuncError = null;
    try {
      runCodeSandbox('const x = 42;', sumProblem.tests);
    } catch (err) {
      missingFuncError = err;
    }
    assert(missingFuncError !== null, 'Sandbox validates presence of solve function definition');

    // -------------------------------------------------------------
    // PHASE 3: REAL-TIME TWO-PLAYER MATCH FLOW (US-05, US-07, US-08)
    // -------------------------------------------------------------
    console.log('\n--- Phase 3: Synchronized Duel & Countdown Flow ---');
    const health = await fetch(`${serverUrl}/api/health`).then((r) => r.json());
    assert(health.status === 'ok', 'GET /api/health responds with ok status');

    const client1 = createClient();
    await new Promise((resolve) => client1.on('connect', resolve));
    assert(client1.connected, 'Contender 1 (Alice) connected to WebSocket');

    let roomCode = null;
    client1.emit('create_room', { nickname: 'Alice', difficulty: 'easy' });
    await new Promise((resolve) => {
      client1.on('room_created', (data) => {
        roomCode = data.roomCode;
        resolve();
      });
    });
    assert(Boolean(roomCode), `Host created room: ${roomCode}`);

    const client2 = createClient();
    await new Promise((resolve) => client2.on('connect', resolve));
    assert(client2.connected, 'Contender 2 (Bob) connected to WebSocket');

    // Prepare countdown & game_start promises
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

    // Client 2 joins room
    client2.emit('join_room', { roomCode, nickname: 'Bob' });

    // Verify 3-second countdown tick reaches both players (US-05)
    await Promise.all([c1CountdownPromise, c2CountdownPromise]);
    assert(true, 'Synchronized 3-2-1 countdown received simultaneously by both players');

    // Fast-forward or wait for game_start (countdown completes in 3s)
    await Promise.all([c1StartPromise, c2StartPromise]);
    assert(c1GameStart !== null && c2GameStart !== null, 'Both players received game_start payload');
    assert(c1GameStart.problem.id === c2GameStart.problem.id, 'Both players received the exact same problem');
    assert(c1GameStart.problem.tests.length >= 3, 'Problem payload includes verified test cases');
    assert(c1GameStart.totalTime > 0, 'Server-authoritative timer limit initialized');

    // Verify Server-Authoritative Timer Tick
    let tickReceived = null;
    await new Promise((resolve) => {
      client1.on('timer_tick', (data) => {
        tickReceived = data;
        resolve();
      });
    });
    assert(tickReceived !== null && tickReceived.timeRemaining <= tickReceived.totalTime, 'Authoritative timer_tick broadcasted by server');

    // -------------------------------------------------------------
    // PHASE 4: OPPONENT PROGRESS BROADCASTING (US-07)
    // -------------------------------------------------------------
    console.log('\n--- Phase 4: Live Opponent Progress Broadcasting ---');
    let bobProgressOnAlice = null;
    const progressPromise = new Promise((resolve) => {
      client1.on('opponent_progress', (data) => {
        bobProgressOnAlice = data;
        resolve();
      });
    });

    // Bob runs code and passes 2 tests
    client2.emit('player_progress', { roomCode, testsPassed: 2, totalTests: 5 });
    await progressPromise;

    assert(bobProgressOnAlice !== null, 'Alice received opponent_progress from Bob');
    assert(bobProgressOnAlice.testsPassed === 2, 'Opponent progress reflects tests passed count (2/5)');
    assert(bobProgressOnAlice.nickname === 'Bob', 'Opponent nickname is correctly identified as Bob');

    // -------------------------------------------------------------
    // PHASE 5: FIRST-TO-SOLVE ATOMIC WIN RESOLUTION (US-08)
    // -------------------------------------------------------------
    console.log('\n--- Phase 5: Atomic First-to-Solve Win Determination ---');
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

    assert(c1GameOver !== null && c2GameOver !== null, 'game_over event received by both contestants');
    assert(c1GameOver.result === 'win', 'Game over result is "win"');
    assert(c1GameOver.winnerNickname === 'Alice', 'Winner is declared as Alice');
    assert(c1GameOver.elapsedSeconds >= 0, 'Elapsed match duration is reported accurately');

    const activeRoom = getRoom(roomCode);
    assert(activeRoom.status === 'game_over', 'Room status updated to game_over');
    assert(activeRoom.timer === null, 'Server countdown timer interval safely disposed');

    client1.disconnect();
    client2.disconnect();

    // -------------------------------------------------------------
    // PHASE 6: MID-GAME DISCONNECT FORFEIT VICTORY (US-09)
    // -------------------------------------------------------------
    console.log('\n--- Phase 6: Mid-Game Disconnection & Forfeit Resolution ---');
    const client3 = createClient();
    await new Promise((resolve) => client3.on('connect', resolve));
    let room2Code = null;

    client3.emit('create_room', { nickname: 'Charlie', difficulty: 'easy' });
    await new Promise((resolve) => {
      client3.on('room_created', (data) => {
        room2Code = data.roomCode;
        resolve();
      });
    });

    const client4 = createClient();
    await new Promise((resolve) => client4.on('connect', resolve));
    client4.emit('join_room', { roomCode: room2Code, nickname: 'Dave' });

    // Wait for game to start
    await new Promise((resolve) => {
      client3.on('game_start', resolve);
    });

    let charlieForfeitWin = null;
    const forfeitPromise = new Promise((resolve) => {
      client3.on('game_over', (data) => {
        charlieForfeitWin = data;
        resolve();
      });
    });

    // Dave drops connection mid-match
    client4.disconnect();
    await forfeitPromise;

    assert(charlieForfeitWin !== null, 'Charlie received game_over event after opponent disconnected');
    assert(charlieForfeitWin.result === 'forfeit', 'Game over result is "forfeit"');
    assert(charlieForfeitWin.winnerNickname === 'Charlie', 'Remaining player (Charlie) awarded forfeit victory');

    client3.disconnect();
    await wait(50);
    assert(!rooms.has(room2Code), 'Forfeited room memory disposed after all players leave');

    console.log('\n================================================================');
    console.log(`🎉 ALL ${passed}/${total} SPRINT 2 INTEGRATION TESTS PASSED!`);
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
