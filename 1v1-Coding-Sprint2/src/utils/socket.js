/**
 * Client-Side Socket.IO Singleton
 * Responsible Member: Djerbouaa Zakaria (Frontend Developer)
 */

import { io } from 'socket.io-client';

const SERVER_URL = window.location.origin;

export const socket = io(SERVER_URL, {
  autoConnect: false,
  transports: ['websocket', 'polling']
});
