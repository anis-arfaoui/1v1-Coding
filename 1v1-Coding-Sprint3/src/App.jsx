/**
 * Main Application Component (React State Machine & Socket Binding - Sprint 3)
 * Responsible Member: Djerbouaa Zakaria (Frontend & UI Polish Specialist)
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HomeScreen from './components/HomeScreen';
import LobbyScreen from './components/LobbyScreen';
import CountdownOverlay from './components/CountdownOverlay';
import DuelScreen from './components/DuelScreen';
import GameOverModal from './components/GameOverModal';
import { socket } from './utils/socket';

export default function App() {
  const [gameState, setGameState] = useState('home'); // 'home' | 'lobby' | 'in_game'
  const [roomCode, setRoomCode] = useState(null);
  const [nickname, setNickname] = useState(() => localStorage.getItem('duel_nickname') || '');
  const [difficulty, setDifficulty] = useState('any');
  const [players, setPlayers] = useState([]);
  const [myId, setMyId] = useState(null);
  const [isConnected, setIsConnected] = useState(socket.connected);
  const [isCreating, setIsCreating] = useState(false);
  const [isJoining, setIsJoining] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  // Match State
  const [countdownSec, setCountdownSec] = useState(null);
  const [problem, setProblem] = useState(null);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [totalTime, setTotalTime] = useState(0);
  const [unlockedHints, setUnlockedHints] = useState([]);
  const [gameOverData, setGameOverData] = useState(null);
  const [rematchPlayers, setRematchPlayers] = useState([]);

  useEffect(() => {
    function onConnect() {
      setIsConnected(true);
      setMyId(socket.id);
      setErrorMessage(null);
      console.log('[Socket] Connected to server with id:', socket.id);
    }

    function onDisconnect() {
      setIsConnected(false);
      console.log('[Socket] Disconnected from server');
    }

    function onConnectError(err) {
      console.warn('[Socket Connect Error]:', err?.message || err);
      setIsConnected(false);
      setIsCreating(false);
      setIsJoining(false);
      setErrorMessage(
        'Unable to connect to game server. Please make sure the backend is running on port 3000.'
      );
    }

    function onRoomCreated({ roomCode: code, difficulty: diff, players: initialPlayers }) {
      setIsCreating(false);
      setRoomCode(code);
      setDifficulty(diff || 'any');
      setPlayers(initialPlayers || []);
      setGameState('lobby');
      setErrorMessage(null);
      setGameOverData(null);
    }

    function onRoomJoined({ roomCode: code, difficulty: diff, players: initialPlayers }) {
      setIsJoining(false);
      setRoomCode(code);
      setDifficulty(diff || 'any');
      setPlayers(initialPlayers || []);
      setGameState('lobby');
      setErrorMessage(null);
      setGameOverData(null);
    }

    function onPlayerJoined({ players: updatedPlayers }) {
      console.log('[Socket] Player joined event received:', updatedPlayers);
      setPlayers(updatedPlayers);
    }

    function onPlayerLeft({ players: updatedPlayers, message }) {
      console.log('[Socket] Player left:', message);
      setPlayers(updatedPlayers);
      if (message) {
        setErrorMessage(message);
        setTimeout(() => setErrorMessage(null), 5000);
      }
    }

    function onOpponentLeft({ message }) {
      console.log('[Socket] Opponent left:', message);
      if (message) {
        setErrorMessage(message);
        setTimeout(() => setErrorMessage(null), 5000);
      }
      setCountdownSec(null);
      if (gameState === 'lobby') {
        setPlayers((prev) => prev.slice(0, 1));
      }
    }

    // US-05: Synchronized 3-2-1 Countdown
    function onCountdownTick({ seconds }) {
      console.log('[Socket] Countdown tick:', seconds);
      setCountdownSec(seconds);
    }

    // US-05: Game Start with shared problem
    function onGameStart(data) {
      console.log('[Socket] Game starting with problem:', data.problem.title);
      setCountdownSec(null);
      setProblem(data.problem);
      setTimeRemaining(data.timeRemaining);
      setTotalTime(data.totalTime);
      setPlayers(data.players);
      setUnlockedHints([]);
      setGameOverData(null);
      setRematchPlayers([]);
      setGameState('in_game');
    }

    // Server-Authoritative Timer Tick
    function onTimerTick({ timeRemaining: remaining, totalTime: total }) {
      setTimeRemaining(remaining);
      setTotalTime(total);
    }

    // US-09: Progressive Hint Unlock
    function onHintUnlocked(hintData) {
      console.log('[Socket] Hint unlocked:', hintData);
      setUnlockedHints((prev) => {
        if (prev.some((h) => h.hintIndex === hintData.hintIndex)) return prev;
        return [...prev, hintData];
      });
    }

    // Live Opponent Progress
    function onOpponentProgress({ playerId, testsPassed, totalTests }) {
      setPlayers((prev) =>
        prev.map((p) => (p.id === playerId ? { ...p, testsPassed, totalTests } : p))
      );
    }

    // US-08: Game Over (Win / Draw / Forfeit)
    function onGameOver(data) {
      console.log('[Socket] Game over:', data);
      setGameOverData(data);
    }

    // Rematch update
    function onRematchUpdate({ readyPlayers }) {
      setRematchPlayers(readyPlayers || []);
    }

    function onErrorMessage({ message }) {
      console.warn('[Socket Error]:', message);
      setErrorMessage(message);
      setIsCreating(false);
      setIsJoining(false);
    }

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('connect_error', onConnectError);
    socket.on('room_created', onRoomCreated);
    socket.on('room_joined', onRoomJoined);
    socket.on('player_joined', onPlayerJoined);
    socket.on('player_left', onPlayerLeft);
    socket.on('opponent_left', onOpponentLeft);
    socket.on('countdown_tick', onCountdownTick);
    socket.on('game_start', onGameStart);
    socket.on('timer_tick', onTimerTick);
    socket.on('hint_unlocked', onHintUnlocked);
    socket.on('opponent_progress', onOpponentProgress);
    socket.on('game_over', onGameOver);
    socket.on('rematch_update', onRematchUpdate);
    socket.on('error_message', onErrorMessage);

    if (socket.connected) {
      setIsConnected(true);
      setMyId(socket.id);
    } else {
      socket.connect();
    }

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('connect_error', onConnectError);
      socket.off('room_created', onRoomCreated);
      socket.off('room_joined', onRoomJoined);
      socket.off('player_joined', onPlayerJoined);
      socket.off('player_left', onPlayerLeft);
      socket.off('opponent_left', onOpponentLeft);
      socket.off('countdown_tick', onCountdownTick);
      socket.off('game_start', onGameStart);
      socket.off('timer_tick', onTimerTick);
      socket.off('hint_unlocked', onHintUnlocked);
      socket.off('opponent_progress', onOpponentProgress);
      socket.off('game_over', onGameOver);
      socket.off('rematch_update', onRematchUpdate);
      socket.off('error_message', onErrorMessage);
    };
  }, [gameState]);

  // Actions
  const handleCreateRoom = (nick, selectedDifficulty) => {
    const cleanNick = nick.trim();
    setNickname(cleanNick);
    setDifficulty(selectedDifficulty);
    setIsCreating(true);
    setErrorMessage(null);

    if (!socket.connected) {
      socket.connect();
    }

    socket.emit('create_room', {
      nickname: cleanNick,
      difficulty: selectedDifficulty
    });
  };

  const handleJoinRoom = (code, nick) => {
    const cleanNick = nick.trim();
    const cleanCode = code.trim().toUpperCase();
    setNickname(cleanNick);
    setIsJoining(true);
    setErrorMessage(null);

    if (!socket.connected) {
      socket.connect();
    }

    socket.emit('join_room', {
      roomCode: cleanCode,
      nickname: cleanNick
    });
  };

  const handleLeaveRoom = () => {
    if (roomCode) {
      socket.emit('leave_room', { roomCode });
    }
    setGameState('home');
    setRoomCode(null);
    setPlayers([]);
    setCountdownSec(null);
    setProblem(null);
    setGameOverData(null);
    setRematchPlayers([]);
    setErrorMessage(null);

    if (window.location.search) {
      window.history.pushState({}, '', window.location.pathname);
    }
  };

  // US-08: Notify server of solved state
  const handleSolved = () => {
    if (roomCode) {
      socket.emit('solved', { roomCode });
    }
  };

  // US-07: Broadcast test progress
  const handleProgressUpdate = (testsPassed, totalTests) => {
    if (roomCode) {
      socket.emit('player_progress', { roomCode, testsPassed, totalTests });
    }
  };

  // Rematch request
  const handlePlayAgain = () => {
    if (roomCode) {
      socket.emit('play_again', { roomCode });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col font-sans">
      <Header
        roomCode={roomCode}
        nickname={nickname}
        isConnected={isConnected}
        onLeaveRoom={roomCode ? handleLeaveRoom : null}
      />

      {/* Synchronized Countdown Overlay */}
      {countdownSec !== null && <CountdownOverlay seconds={countdownSec} />}

      <main className="flex-1 flex flex-col justify-center">
        {gameState === 'home' && (
          <HomeScreen
            onCreateRoom={handleCreateRoom}
            onJoinRoom={handleJoinRoom}
            errorMessage={errorMessage}
            isCreating={isCreating}
            isJoining={isJoining}
          />
        )}

        {gameState === 'lobby' && (
          <LobbyScreen
            roomCode={roomCode}
            difficulty={difficulty}
            players={players}
            myId={myId}
            onLeaveRoom={handleLeaveRoom}
          />
        )}

        {gameState === 'in_game' && problem && (
          <DuelScreen
            problem={problem}
            timeRemaining={timeRemaining}
            totalTime={totalTime}
            unlockedHints={unlockedHints}
            players={players}
            myId={myId}
            onSolved={handleSolved}
            onProgressUpdate={handleProgressUpdate}
          />
        )}
      </main>

      {/* Game Over Modal */}
      {gameOverData && (
        <GameOverModal
          gameOverData={gameOverData}
          myId={myId}
          onPlayAgain={handlePlayAgain}
          onLeaveRoom={handleLeaveRoom}
          rematchPlayers={rematchPlayers}
        />
      )}

      <footer className="border-t border-slate-900 py-3 text-center text-xs text-slate-500">
        1v1 Coding Duel &bull; Sprint 3: Hardening, Deployment & Final Demo
      </footer>
    </div>
  );
}
