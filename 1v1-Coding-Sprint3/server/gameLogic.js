/**
 * Server-Authoritative Duel Game Logic & Match Referee (Sprint 3)
 * Responsible Member: Brik Djalel (Backend Reliability & Deployment Specialist)
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load problems dataset
const problemsPath = path.join(__dirname, '..', 'problems.json');
export let problems = [];
try {
  const problemsData = fs.readFileSync(problemsPath, 'utf8');
  problems = JSON.parse(problemsData);
  console.log(`[GameLogic] Loaded ${problems.length} problems successfully.`);
} catch (err) {
  console.error('[GameLogic] Failed to load problems.json:', err);
}

/**
 * Selects a challenge matching the desired difficulty.
 * Avoids repeated problems during rematches by excluding the previous challenge ID.
 * @param {string} difficulty - 'any' | 'easy' | 'medium' | 'hard'
 * @param {number|null} excludeId - challenge ID to avoid repeated problems in rematches
 * @returns {object}
 */
export function selectProblem(difficulty, excludeId = null) {
  let pool = problems;
  if (difficulty && difficulty !== 'any') {
    const filtered = problems.filter((p) => p.difficulty === difficulty.toLowerCase());
    if (filtered.length > 0) pool = filtered;
  }
  if (excludeId && pool.length > 1) {
    const withoutExcluded = pool.filter((p) => p.id !== excludeId);
    if (withoutExcluded.length > 0) pool = withoutExcluded;
  }
  const randomIndex = Math.floor(Math.random() * pool.length);
  return pool[randomIndex];
}

/**
 * Initiates the synchronized 3-second countdown sequence.
 * @param {object} io - Socket.IO server
 * @param {object} room - Room state object
 */
export function startCountdown(io, room) {
  if (room.countdownTimer) clearInterval(room.countdownTimer);
  if (room.timer) clearInterval(room.timer);

  room.status = 'countdown';
  room.solveLocked = false;
  let countdownSec = 3;

  io.to(room.code).emit('countdown_tick', { seconds: countdownSec });

  room.countdownTimer = setInterval(() => {
    countdownSec--;
    if (countdownSec > 0) {
      io.to(room.code).emit('countdown_tick', { seconds: countdownSec });
    } else {
      clearInterval(room.countdownTimer);
      room.countdownTimer = null;
      startGame(io, room);
    }
  }, 1000);
}

/**
 * Starts a duel match with an authoritative 1-second interval timer.
 * @param {object} io - Socket.IO server
 * @param {object} room - Room state object
 */
export function startGame(io, room) {
  if (room.timer) clearInterval(room.timer);

  const problem = selectProblem(room.difficulty, room.problem ? room.problem.id : null);
  room.problem = problem;
  room.status = 'in_game';
  room.solveLocked = false;
  room.timeRemaining = problem.timeLimit;
  room.totalTime = problem.timeLimit;
  room.hintsSent = 0;
  room.unlockedHints = [];

  // Reset player match statistics
  room.players.forEach((p) => {
    p.testsPassed = 0;
    p.totalTests = problem.tests.length;
    p.readyForRematch = false;
  });

  // Broadcast game start to room channel (US-05)
  io.to(room.code).emit('game_start', {
    problem: {
      id: problem.id,
      title: problem.title,
      difficulty: problem.difficulty,
      timeLimit: problem.timeLimit,
      description: problem.description,
      example: problem.example,
      starterCode: problem.starterCode,
      tests: problem.tests,
      hintsCount: problem.hints.length
    },
    totalTime: room.totalTime,
    timeRemaining: room.timeRemaining,
    players: room.players.map((p) => ({
      id: p.id,
      nickname: p.nickname,
      testsPassed: 0,
      totalTests: problem.tests.length
    }))
  });

  // Server-authoritative 1-second countdown clock
  room.timer = setInterval(() => {
    if (room.status !== 'in_game') {
      clearInterval(room.timer);
      room.timer = null;
      return;
    }

    room.timeRemaining--;

    // Broadcast timer tick to both contestants
    io.to(room.code).emit('timer_tick', {
      timeRemaining: room.timeRemaining,
      totalTime: room.totalTime
    });

    // Progressive Hint 1: unlocked at 1/3 of elapsed time (2/3 time remaining)
    const hint1Threshold = Math.floor((room.totalTime * 2) / 3);
    if (room.hintsSent === 0 && room.timeRemaining <= hint1Threshold && problem.hints.length > 0) {
      room.hintsSent = 1;
      const hintData = { hintIndex: 1, text: problem.hints[0] };
      room.unlockedHints.push(hintData);
      io.to(room.code).emit('hint_unlocked', hintData);
    }

    // Progressive Hint 2: unlocked at 2/3 of elapsed time (1/3 time remaining)
    const hint2Threshold = Math.floor((room.totalTime * 1) / 3);
    if (room.hintsSent === 1 && room.timeRemaining <= hint2Threshold && problem.hints.length > 1) {
      room.hintsSent = 2;
      const hintData = { hintIndex: 2, text: problem.hints[1] };
      room.unlockedHints.push(hintData);
      io.to(room.code).emit('hint_unlocked', hintData);
    }

    // Timer expires -> Server declares Draw (US-08)
    if (room.timeRemaining <= 0) {
      clearInterval(room.timer);
      room.timer = null;
      room.status = 'game_over';

      io.to(room.code).emit('game_over', {
        result: 'draw',
        winnerNickname: null,
        reason: 'Time expired! No player passed all test cases within the limit.',
        players: room.players
      });
    }
  }, 1000);
}

/**
 * Handles live opponent progress updates during test execution.
 * @param {object} io - Socket.IO server
 * @param {object} room - Room state object
 * @param {string} socketId
 * @param {number} testsPassed
 * @param {number} totalTests
 */
export function handleProgress(io, room, socketId, testsPassed, totalTests) {
  if (!room || room.status !== 'in_game') return;

  const player = room.players.find((p) => p.id === socketId);
  if (!player) return;

  player.testsPassed = testsPassed;
  player.totalTests = totalTests;

  // Broadcast to opponent
  io.to(room.code).emit('opponent_progress', {
    playerId: socketId,
    nickname: player.nickname,
    testsPassed,
    totalTests
  });
}

/**
 * Handles atomic win resolution when a player submits 100% passing tests.
 * Enforces an atomic lock to ensure near-simultaneous solves yield exactly one winner.
 * @param {object} io - Socket.IO server
 * @param {object} room - Room state object
 * @param {string} winnerSocketId
 */
export function handleSolved(io, room, winnerSocketId) {
  if (!room || room.status !== 'in_game') return;

  // Atomic lock: ignore subsequent solve events once a win is registered
  if (room.solveLocked) return;
  room.solveLocked = true;

  const winner = room.players.find((p) => p.id === winnerSocketId);
  if (!winner) return;

  room.status = 'game_over';
  if (room.timer) {
    clearInterval(room.timer);
    room.timer = null;
  }

  const elapsedSeconds = room.totalTime - room.timeRemaining;

  console.log(`[GameLogic] Match in ${room.code} WON by ${winner.nickname} in ${elapsedSeconds}s!`);

  io.to(room.code).emit('game_over', {
    result: 'win',
    winnerId: winner.id,
    winnerNickname: winner.nickname,
    elapsedSeconds,
    reason: `${winner.nickname} solved all test cases first in ${elapsedSeconds} seconds!`,
    players: room.players
  });
}

/**
 * Resolves mid-game player disconnection (forfeit victory).
 * @param {object} io - Socket.IO server
 * @param {object} room - Room state object
 * @param {string} disconnectedSocketId
 */
export function handleDisconnectionForfeit(io, room, disconnectedSocketId) {
  if (!room) return;

  const leavingPlayer = room.players.find((p) => p.id === disconnectedSocketId);
  const remainingPlayers = room.players.filter((p) => p.id !== disconnectedSocketId);

  room.players = remainingPlayers;

  if (room.status === 'in_game') {
    // Forfeit victory awarded to the remaining player (US-09, US-11)
    if (room.timer) {
      clearInterval(room.timer);
      room.timer = null;
    }
    room.status = 'game_over';

    const remainingPlayer = remainingPlayers[0];
    io.to(room.code).emit('game_over', {
      result: 'forfeit',
      winnerId: remainingPlayer ? remainingPlayer.id : null,
      winnerNickname: remainingPlayer ? remainingPlayer.nickname : 'Opponent',
      reason: `${leavingPlayer ? leavingPlayer.nickname : 'Opponent'} disconnected mid-game. ${remainingPlayer ? remainingPlayer.nickname : 'You'} win by forfeit!`,
      players: room.players
    });
  } else if (room.status === 'countdown') {
    if (room.countdownTimer) {
      clearInterval(room.countdownTimer);
      room.countdownTimer = null;
    }
    room.status = 'waiting';
    io.to(room.code).emit('opponent_left', {
      message: 'Opponent disconnected during countdown. Waiting for another player...'
    });
  } else {
    io.to(room.code).emit('opponent_left', {
      message: `${leavingPlayer ? leavingPlayer.nickname : 'Opponent'} has left the room.`
    });
  }
}

/**
 * Coordinates rematch agreement between players.
 * @param {object} io - Socket.IO server
 * @param {object} room - Room state object
 * @param {string} socketId
 */
export function handleRematch(io, room, socketId) {
  if (!room) return;

  const player = room.players.find((p) => p.id === socketId);
  if (player) {
    player.readyForRematch = true;
  }

  const readyNicknames = room.players.filter((p) => p.readyForRematch).map((p) => p.nickname);
  io.to(room.code).emit('rematch_update', {
    readyPlayers: readyNicknames
  });

  // Start rematch if all players agreed and room has 2 players
  if (room.players.every((p) => p.readyForRematch) && room.players.length >= 2) {
    room.players.forEach((p) => (p.readyForRematch = false));
    startCountdown(io, room);
  }
}
