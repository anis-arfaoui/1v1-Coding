/**
 * Express & Socket.IO HTTP Server Entry Point (Sprint 3)
 * Production-Hardened Server with Graceful Shutdown & Health Monitoring
 * Responsible Member: Brik Djalel (Backend Reliability & Deployment Specialist)
 */

import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { rooms, getRoom, clearAllRooms } from './server/rooms.js';
import { problems } from './server/gameLogic.js';
import { registerSocketHandlers } from './server/socketHandlers.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// Serve static frontend from dist and runner from public
const distPath = path.join(__dirname, 'dist');
const publicPath = path.join(__dirname, 'public');

if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
}
app.use(express.static(publicPath));

// API: Health check & monitoring (US-10, US-11)
app.get('/api/health', (req, res) => {
  const memory = process.memoryUsage();
  res.json({
    status: 'ok',
    sprint: 'Sprint 3: Hardening, Deployment & Final Demo',
    environment: process.env.NODE_ENV || 'development',
    uptimeSeconds: Math.floor(process.uptime()),
    activeRooms: rooms.size,
    problemsCount: problems.length,
    memoryUsageMB: {
      rss: Math.round(memory.rss / (1024 * 1024)),
      heapUsed: Math.round(memory.heapUsed / (1024 * 1024)),
      heapTotal: Math.round(memory.heapTotal / (1024 * 1024))
    }
  });
});

// API: Inspect room state
app.get('/api/rooms/:code', (req, res) => {
  const room = getRoom(req.params.code);
  if (!room) {
    return res.status(404).json({ error: 'Room not found' });
  }
  res.json({
    code: room.code,
    difficulty: room.difficulty,
    status: room.status,
    playerCount: room.players.length,
    timeRemaining: room.timeRemaining,
    totalTime: room.totalTime,
    players: room.players.map((p) => ({
      id: p.id,
      nickname: p.nickname,
      isHost: p.isHost,
      testsPassed: p.testsPassed,
      totalTests: p.totalTests
    }))
  });
});

// API: Problem bank summary
app.get('/api/problems', (req, res) => {
  res.json({
    count: problems.length,
    problems: problems.map((p) => ({
      id: p.id,
      title: p.title,
      difficulty: p.difficulty,
      timeLimit: p.timeLimit,
      testsCount: p.tests.length,
      hintsCount: p.hints.length
    }))
  });
});

// Fallback to index.html for SPA client-side routing
app.get('*', (req, res) => {
  const indexPath = fs.existsSync(path.join(distPath, 'index.html'))
    ? path.join(distPath, 'index.html')
    : path.join(publicPath, 'index.html');

  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.send('1v1 Coding Duel (Sprint 3) server running. Build frontend with `npm run build`.');
  }
});

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  },
  transports: ['websocket', 'polling']
});

// Delegate real-time events to socketHandlers
io.on('connection', (socket) => {
  registerSocketHandlers(io, socket);
});

// Graceful process termination handling
function gracefulShutdown(signal) {
  console.log(`\n[Server] Received ${signal}. Closing gracefully...`);
  clearAllRooms();
  io.close(() => {
    console.log('[Server] Socket.IO connections closed.');
    server.close(() => {
      console.log('[Server] HTTP server closed.');
      if (process.env.NODE_ENV !== 'test') {
        process.exit(0);
      }
    });
  });
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// Only bind to PORT automatically if not in a test runner environment
const PORT = process.env.PORT || 3000;
if (process.env.NODE_ENV !== 'test') {
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`⚔️  1v1 Coding Duel (Sprint 3) server listening on http://localhost:${PORT}`);
    console.log(`📡 Health endpoint available at http://localhost:${PORT}/api/health`);
  });
}

export { app, server, io };
