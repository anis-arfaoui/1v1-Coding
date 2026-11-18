/**
 * In-Memory Room Management & Lifecycle Store (Sprint 3)
 * Responsible Member: Brik Djalel (Backend Reliability & Deployment Specialist)
 */

export const rooms = new Map();

/**
 * Generates an unambiguous 6-character room code.
 * Excludes confusing glyphs (0, O, 1, I, L) to prevent player transcription errors.
 * @returns {string}
 */
export function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  do {
    code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
  } while (rooms.has(code));
  return code;
}

/**
 * Creates a new duel room.
 * @param {string} hostSocketId
 * @param {string} nickname
 * @param {string} difficulty
 * @returns {object} { success: boolean, room?: object, player?: object, error?: string, type?: string }
 */
export function createRoom(hostSocketId, nickname, difficulty = 'any') {
  const cleanNick = (nickname || '').trim();

  if (!cleanNick) {
    return {
      success: false,
      type: 'INVALID_NICKNAME',
      error: 'Please enter a valid nickname to create a room.'
    };
  }

  const code = generateRoomCode();
  const hostPlayer = {
    id: hostSocketId,
    nickname: cleanNick,
    isHost: true,
    testsPassed: 0,
    totalTests: 0,
    readyForRematch: false,
    joinedAt: new Date().toISOString()
  };

  const room = {
    code,
    difficulty: difficulty || 'any',
    status: 'waiting', // 'waiting' | 'countdown' | 'in_game' | 'game_over'
    createdAt: new Date().toISOString(),
    players: [hostPlayer],
    problem: null,
    timer: null,
    countdownTimer: null,
    timeRemaining: 0,
    totalTime: 0,
    hintsSent: 0,
    unlockedHints: [],
    solveLocked: false // Atomic lock to prevent duplicate win triggers
  };

  rooms.set(code, room);

  return {
    success: true,
    room,
    player: hostPlayer
  };
}

/**
 * Adds a guest player to an existing room.
 * @param {string} guestSocketId
 * @param {string} roomCode
 * @param {string} nickname
 * @returns {object} { success: boolean, room?: object, player?: object, error?: string, type?: string }
 */
export function joinRoom(guestSocketId, roomCode, nickname) {
  const cleanCode = (roomCode || '').trim().toUpperCase();
  const cleanNick = (nickname || '').trim();

  if (!cleanCode) {
    return {
      success: false,
      type: 'EMPTY_ROOM_CODE',
      error: 'Please enter a 6-character room code.'
    };
  }

  if (!cleanNick) {
    return {
      success: false,
      type: 'INVALID_NICKNAME',
      error: 'Please enter a valid nickname to join.'
    };
  }

  const room = rooms.get(cleanCode);
  if (!room) {
    return {
      success: false,
      type: 'ROOM_NOT_FOUND',
      error: `Room "${cleanCode}" was not found. Please verify the code.`
    };
  }

  if (room.players.length >= 2) {
    return {
      success: false,
      type: 'ROOM_FULL',
      error: `Room "${cleanCode}" is already full (2/2 players).`
    };
  }

  if (room.status === 'in_game') {
    return {
      success: false,
      type: 'ROOM_IN_PROGRESS',
      error: `Duel in room "${cleanCode}" is already in progress.`
    };
  }

  const guestPlayer = {
    id: guestSocketId,
    nickname: cleanNick,
    isHost: false,
    testsPassed: 0,
    totalTests: 0,
    readyForRematch: false,
    joinedAt: new Date().toISOString()
  };

  room.players.push(guestPlayer);

  return {
    success: true,
    room,
    player: guestPlayer
  };
}

/**
 * Removes a player from a room upon leaving or disconnecting.
 * Cleans up active intervals and room records when empty to prevent memory leaks.
 * @param {string} socketId
 * @param {string} roomCode
 * @returns {object}
 */
export function leaveRoom(socketId, roomCode) {
  if (!roomCode) return { success: false };
  const room = rooms.get(roomCode);
  if (!room) return { success: false };

  const playerIndex = room.players.findIndex((p) => p.id === socketId);
  if (playerIndex === -1) return { success: false };

  const [removedPlayer] = room.players.splice(playerIndex, 1);

  // If room is empty, clear active timers and clean memory
  if (room.players.length === 0) {
    if (room.timer) {
      clearInterval(room.timer);
      room.timer = null;
    }
    if (room.countdownTimer) {
      clearInterval(room.countdownTimer);
      room.countdownTimer = null;
    }
    rooms.delete(roomCode);
    return {
      success: true,
      roomDestroyed: true,
      leftPlayer: removedPlayer
    };
  }

  // If host leaves, promote remaining player to host
  if (removedPlayer.isHost && room.players.length > 0) {
    room.players[0].isHost = true;
  }

  return {
    success: true,
    roomDestroyed: false,
    room,
    leftPlayer: removedPlayer
  };
}

/**
 * Retrieves a room by code
 * @param {string} code
 * @returns {object|undefined}
 */
export function getRoom(code) {
  return rooms.get((code || '').trim().toUpperCase());
}

/**
 * Clean up all rooms and their timers (used for graceful server shutdown and testing)
 */
export function clearAllRooms() {
  for (const [code, room] of rooms.entries()) {
    if (room.timer) clearInterval(room.timer);
    if (room.countdownTimer) clearInterval(room.countdownTimer);
  }
  rooms.clear();
}
