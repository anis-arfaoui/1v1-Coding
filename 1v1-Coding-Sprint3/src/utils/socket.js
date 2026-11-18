/**
 * Client-Side Socket.IO Singleton (Sprint 3)
 * Responsible Member: Djerbouaa Zakaria (Frontend & UI Polish Specialist)
 */

import { io } from 'socket.io-client';

const SERVER_URL = window.location.origin;

export const socket = io(SERVER_URL, {
  autoConnect: false,
  transports: ['websocket', 'polling']
});
