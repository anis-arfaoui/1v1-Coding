/**
 * Express & Socket.IO HTTP Server Entry Point (Sprint 2)
 * Responsible Member: Brik Djalel (Backend Developer)
 */

import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { rooms, getRoom } from './server/rooms.js';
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

// API: Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    sprint: 'Sprint 2: Coding Challenge & Match Logic',
    activeRooms: rooms.size,
    problemsCount: problems.length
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
    players: room.players.map((p) => ({
      nickname: p.nickname,
      isHost: p.isHost,
      testsPassed: p.testsPassed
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
    res.send('1v1 Coding Duel (Sprint 2) server running. Build frontend with `npm run build`.');
  }
});

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// Delegate real-time events to socketHandlers
io.on('connection', (socket) => {
  registerSocketHandlers(io, socket);
});

// Only bind to PORT automatically if not in a test runner environment
const PORT = process.env.PORT || 3000;
if (process.env.NODE_ENV !== 'test') {
  server.listen(PORT, () => {
    console.log(`⚔️  1v1 Coding Duel (Sprint 2) server listening on http://localhost:${PORT}`);
  });
}

export { app, server, io };
