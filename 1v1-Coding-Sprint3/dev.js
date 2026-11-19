/**
 * Unified Development Environment Launcher (Sprint 3)
 * Concurrently boots the Express/Socket.IO backend server and Vite frontend.
 * Author: Brik Djalel & Djerbouaa Zakaria
 */

import net from 'net';
import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function isPortListening(port, host = '127.0.0.1') {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    socket.setTimeout(600);
    socket.once('connect', () => {
      socket.destroy();
      resolve(true);
    });
    socket.once('timeout', () => {
      socket.destroy();
      resolve(false);
    });
    socket.once('error', () => {
      resolve(false);
    });
    socket.connect(port, host);
  });
}

async function main() {
  const backendPort = process.env.PORT || 3000;
  const isBackendRunning = await isPortListening(backendPort);

  let serverProcess = null;

  if (isBackendRunning) {
    console.log(`[Dev Launcher] ⚡ Backend server is already running on http://127.0.0.1:${backendPort}`);
  } else {
    console.log(`[Dev Launcher] 🚀 Starting Express & Socket.IO backend on http://127.0.0.1:${backendPort}...`);
    serverProcess = spawn(process.execPath, ['server.js'], {
      cwd: __dirname,
      stdio: 'inherit',
      env: { ...process.env, NODE_ENV: 'development' }
    });

    serverProcess.on('error', (err) => {
      console.error('[Dev Launcher] Failed to start backend server:', err);
    });

    // Wait until backend port is actively listening before starting Vite
    for (let i = 0; i < 40; i++) {
      if (await isPortListening(backendPort)) {
        break;
      }
      await new Promise((res) => setTimeout(res, 100));
    }
  }

  console.log('[Dev Launcher] 🌐 Launching Vite frontend dev server...');
  const viteBin = path.join(
    __dirname,
    'node_modules',
    '.bin',
    process.platform === 'win32' ? 'vite.cmd' : 'vite'
  );

  const viteProcess = spawn(viteBin, process.argv.slice(2), {
    cwd: __dirname,
    stdio: 'inherit',
    shell: process.platform === 'win32'
  });

  viteProcess.on('error', (err) => {
    console.error('[Dev Launcher] Failed to start Vite:', err);
  });

  const cleanup = () => {
    if (serverProcess && !serverProcess.killed) {
      try {
        serverProcess.kill();
      } catch {}
    }
    if (viteProcess && !viteProcess.killed) {
      try {
        viteProcess.kill();
      } catch {}
    }
    process.exit(0);
  };

  process.on('SIGINT', cleanup);
  process.on('SIGTERM', cleanup);

  viteProcess.on('exit', (code) => {
    if (serverProcess && !serverProcess.killed) {
      try {
        serverProcess.kill();
      } catch {}
    }
    process.exit(code || 0);
  });
}

main().catch((err) => {
  console.error('[Dev Launcher] Fatal error:', err);
  process.exit(1);
});
