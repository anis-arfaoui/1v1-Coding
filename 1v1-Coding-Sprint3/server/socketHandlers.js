/**
 * Socket.IO Real-Time Connection & Event Dispatcher (Sprint 3)
 * Responsible Member: Brik Djalel (Backend Reliability & Deployment Specialist)
 */

import { createRoom, joinRoom, leaveRoom, getRoom, rooms } from './rooms.js';
import {
  startCountdown,
  handleSolved,
  handleDisconnectionForfeit,
  handleRematch
} from './gameLogic.js';

export function registerSocketHandlers(io, socket) {
  let currentRoomCode = null;

  // US-01: Create Room
  socket.on('create_room', ({ nickname, difficulty }) => {
    const result = createRoom(socket.id, nickname, difficulty);

    if (!result.success) {
      return socket.emit('error_message', {
        type: result.type,
        message: result.error
      });
    }

    const { room, player } = result;
    currentRoomCode = room.code;
    socket.join(room.code);

    console.log(`[Sprint 3] Room created: ${room.code} by ${player.nickname} (${socket.id})`);

    socket.emit('room_created', {
      roomCode: room.code,
      difficulty: room.difficulty,
      status: room.status,
      players: room.players,
      player
    });
  });

  // US-02 & US-11: Join Room with comprehensive validation
  socket.on('join_room', ({ roomCode, nickname }) => {
    const result = joinRoom(socket.id, roomCode, nickname);

    if (!result.success) {
      return socket.emit('error_message', {
        type: result.type,
        message: result.error
      });
    }

    const { room, player } = result;
    currentRoomCode = room.code;
    socket.join(room.code);

    console.log(`[Sprint 3] Player joined: ${room.code} by ${player.nickname} (${socket.id})`);

    // Acknowledge joining player
    socket.emit('room_joined', {
      roomCode: room.code,
      difficulty: room.difficulty,
      status: room.status,
      players: room.players,
      player
    });

    // Notify room of second player
    io.to(room.code).emit('player_joined', {
      roomCode: room.code,
      difficulty: room.difficulty,
      status: room.status,
      players: room.players
    });

    // US-05: Auto-trigger 3-second synchronized countdown when 2 players connect
    if (room.players.length === 2 && room.status === 'waiting') {
      startCountdown(io, room);
    }
  });

  // US-07: Broadcast live opponent progress
  socket.on('player_progress', ({ roomCode, testsPassed, totalTests }) => {
    const targetCode = roomCode || currentRoomCode;
    const room = getRoom(targetCode);
    if (!room || room.status !== 'in_game') return;

    const player = room.players.find((p) => p.id === socket.id);
    if (player) {
      player.testsPassed = testsPassed;
      player.totalTests = totalTests;
    }

    socket.to(targetCode).emit('opponent_progress', {
      playerId: socket.id,
      nickname: player ? player.nickname : 'Opponent',
      testsPassed,
      totalTests
    });
  });

  // US-08: Player solved all test cases first (atomic referee)
  socket.on('solved', ({ roomCode }) => {
    const targetCode = roomCode || currentRoomCode;
    const room = getRoom(targetCode);
    if (!room) return;

    handleSolved(io, room, socket.id);
  });

  // Rematch request
  socket.on('play_again', ({ roomCode }) => {
    const targetCode = roomCode || currentRoomCode;
    const room = getRoom(targetCode);
    if (!room) return;

    handleRematch(io, room, socket.id);
  });

  // Handle voluntary room leave
  socket.on('leave_room', ({ roomCode }) => {
    const targetCode = roomCode || currentRoomCode;
    handleLeave(socket, targetCode);
  });

  // Handle socket disconnection
  socket.on('disconnect', () => {
    if (currentRoomCode) {
      handleDisconnect(socket, currentRoomCode);
    }
  });

  function handleLeave(leavingSocket, code) {
    if (!code) return;
    leavingSocket.leave(code);

    const room = getRoom(code);
    if (!room) return;

    if (room.status === 'in_game') {
      handleDisconnectionForfeit(io, room, leavingSocket.id);
    }

    const result = leaveRoom(leavingSocket.id, code);
    if (!result.success) return;

    if (result.roomDestroyed) {
      console.log(`[Sprint 3] Room ${code} destroyed (empty)`);
    } else {
      console.log(`[Sprint 3] Player ${result.leftPlayer.nickname} left room ${code}`);
      io.to(code).emit('player_left', {
        roomCode: code,
        status: result.room.status,
        players: result.room.players,
        leftPlayerNickname: result.leftPlayer.nickname,
        message: `${result.leftPlayer.nickname} has left the room.`
      });
    }

    if (currentRoomCode === code) {
      currentRoomCode = null;
    }
  }

  function handleDisconnect(leavingSocket, code) {
    if (!code) return;
    const room = getRoom(code);
    if (!room) return;

    if (room.status === 'in_game' || room.status === 'countdown') {
      handleDisconnectionForfeit(io, room, leavingSocket.id);
    }

    const result = leaveRoom(leavingSocket.id, code);
    if (result.roomDestroyed) {
      console.log(`[Sprint 3] Room ${code} destroyed after socket drop`);
    }

    if (currentRoomCode === code) {
      currentRoomCode = null;
    }
  }
}
