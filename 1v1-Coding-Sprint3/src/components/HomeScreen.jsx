/**
 * Home Screen Component (Create & Join Match - Sprint 3)
 * Responsible Member: Djerbouaa Zakaria (Frontend & UI Polish Specialist)
 */

import React, { useState, useEffect } from 'react';
import { Swords, PlusCircle, LogIn, Sparkles, Clock, ShieldCheck, Zap, AlertCircle } from 'lucide-react';

export default function HomeScreen({
  onCreateRoom,
  onJoinRoom,
  errorMessage,
  isCreating = false,
  isJoining = false
}) {
  const [nickname, setNickname] = useState(() => localStorage.getItem('duel_nickname') || '');
  const [joinCode, setJoinCode] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const codeParam = params.get('join');
      return codeParam && codeParam.length === 6 ? codeParam.toUpperCase() : '';
    } catch {
      return '';
    }
  });
  const [difficulty, setDifficulty] = useState('any');
  const [localError, setLocalError] = useState('');

  // Auto-populate room code if URL query has ?join=CODE
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const codeParam = params.get('join');
    if (codeParam && codeParam.length === 6) {
      setJoinCode(codeParam.toUpperCase());
    }
  }, []);

  const handleCreate = (e) => {
    e.preventDefault();
    const cleanNick = nickname.trim();
    if (!cleanNick) {
      setLocalError('Please enter a nickname before creating a room.');
      return;
    }
    setLocalError('');
    localStorage.setItem('duel_nickname', cleanNick);
    onCreateRoom(cleanNick, difficulty);
  };

  const handleJoin = (e) => {
    e.preventDefault();
    const cleanNick = nickname.trim();
    const cleanCode = joinCode.trim().toUpperCase();

    if (!cleanNick) {
      setLocalError('Please enter a nickname before joining a room.');
      return;
    }
    if (!cleanCode) {
      setLocalError('Please enter the 6-character room code.');
      return;
    }
    if (cleanCode.length !== 6) {
      setLocalError('Room code must be exactly 6 characters.');
      return;
    }

    setLocalError('');
    localStorage.setItem('duel_nickname', cleanNick);
    onJoinRoom(cleanCode, cleanNick);
  };

  const displayedError = localError || errorMessage;

  return (
    <div className="flex min-h-[calc(100vh-65px)] flex-col items-center justify-center px-4 py-8 sm:px-6">
      {/* Hero Header */}
      <div className="mb-8 text-center max-w-2xl">
        <div className="inline-flex items-center space-x-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 px-3.5 py-1 text-xs font-semibold text-cyan-400 mb-4 shadow-sm">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Sprint 3 Increment: Hardening, Deployment & Final Demo</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-3">
          1v1 <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">Coding Duel</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-400">
          Two developers enter the arena, receive the same JavaScript problem, and race against an authoritative clock to pass all test cases first!
        </p>
      </div>

      {/* Global Error Banner */}
      {displayedError && (
        <div className="mb-6 flex w-full max-w-xl items-center space-x-2 rounded-xl bg-rose-500/15 border border-rose-500/30 p-3.5 text-xs text-rose-300 animate-fadeIn">
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
          <span className="font-semibold">{displayedError}</span>
        </div>
      )}

      {/* Nickname Input Card */}
      <div className="w-full max-w-xl mb-6">
        <div className="glass-panel rounded-2xl border border-slate-800 p-4 sm:p-5 shadow-xl bg-slate-900/60">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Your Duel Nickname
          </label>
          <input
            type="text"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="e.g. CodeNinja, AdaLovelace, BugHunter"
            maxLength={20}
            className="w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 font-medium transition-all"
          />
        </div>
      </div>

      {/* Dual Cards: Create vs Join */}
      <div className="grid w-full max-w-xl grid-cols-1 gap-6 md:grid-cols-2">
        {/* Card 1: Create Room */}
        <div className="glass-panel flex flex-col justify-between rounded-2xl border border-slate-800 p-5 sm:p-6 shadow-xl hover:border-slate-700 transition-all bg-slate-900/40">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-4">
              <PlusCircle className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-bold text-white mb-1">Create Match</h2>
            <p className="text-xs text-slate-400 mb-4">
              Host a new room, choose challenge difficulty, and invite a friend.
            </p>

            {/* Difficulty Selector */}
            <div className="mb-4">
              <label className="block text-xs font-semibold text-slate-400 mb-2">
                Challenge Difficulty
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { id: 'any', label: 'Any', color: 'hover:border-slate-500' },
                  { id: 'easy', label: 'Easy (5m)', color: 'text-emerald-400' },
                  { id: 'medium', label: 'Medium (10m)', color: 'text-amber-400' },
                  { id: 'hard', label: 'Hard (15m)', color: 'text-rose-400' }
                ].map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setDifficulty(tier.id)}
                    className={`rounded-lg border px-3 py-2 text-center font-medium transition-all cursor-pointer ${
                      difficulty === tier.id
                        ? 'bg-cyan-500/20 border-cyan-500 text-white shadow-sm shadow-cyan-500/20'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:bg-slate-800/50'
                    }`}
                  >
                    {tier.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={handleCreate}
            disabled={isCreating}
            className="w-full flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-cyan-500/25 hover:from-cyan-400 hover:to-blue-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 disabled:opacity-50 transition-all cursor-pointer"
          >
            {isCreating ? (
              <span>Creating Room...</span>
            ) : (
              <>
                <PlusCircle className="h-4 w-4" />
                <span>Create Room & Enter Lobby</span>
              </>
            )}
          </button>
        </div>

        {/* Card 2: Join Room */}
        <div className="glass-panel flex flex-col justify-between rounded-2xl border border-slate-800 p-5 sm:p-6 shadow-xl hover:border-slate-700 transition-all bg-slate-900/40">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 mb-4">
              <LogIn className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-bold text-white mb-1">Join Match</h2>
            <p className="text-xs text-slate-400 mb-4">
              Enter your opponent's 6-character room code to start the countdown.
            </p>

            <div className="mb-4">
              <label className="block text-xs font-semibold text-slate-400 mb-2">
                6-Character Room Code
              </label>
              <input
                type="text"
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                placeholder="e.g. WU7RRV"
                maxLength={6}
                className="w-full rounded-xl bg-slate-950 border border-slate-800 px-4 py-2.5 font-mono text-center text-base tracking-widest text-cyan-400 placeholder-slate-600 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all uppercase"
              />
            </div>
          </div>

          <button
            onClick={handleJoin}
            disabled={isJoining}
            className="w-full flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-purple-500/25 hover:from-purple-500 hover:to-indigo-500 focus:outline-none focus:ring-2 focus:ring-purple-400 disabled:opacity-50 transition-all cursor-pointer"
          >
            {isJoining ? (
              <span>Joining Match...</span>
            ) : (
              <>
                <LogIn className="h-4 w-4" />
                <span>Join Duel Room</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Feature Badges Footer */}
      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 max-w-2xl w-full text-center">
        <div className="glass-panel p-3.5 rounded-xl border border-slate-800/80 bg-slate-950/40">
          <Clock className="h-4 w-4 text-cyan-400 mx-auto mb-1.5" />
          <h3 className="text-xs font-bold text-white">Authoritative Clock</h3>
          <p className="text-[11px] text-slate-400 mt-0.5">Server-timed racing and auto-hints</p>
        </div>
        <div className="glass-panel p-3.5 rounded-xl border border-slate-800/80 bg-slate-950/40">
          <ShieldCheck className="h-4 w-4 text-emerald-400 mx-auto mb-1.5" />
          <h3 className="text-xs font-bold text-white">Web Worker Sandbox</h3>
          <p className="text-[11px] text-slate-400 mt-0.5">2-second timeout prevents freezes</p>
        </div>
        <div className="glass-panel p-3.5 rounded-xl border border-slate-800/80 bg-slate-950/40">
          <Zap className="h-4 w-4 text-purple-400 mx-auto mb-1.5" />
          <h3 className="text-xs font-bold text-white">Instant Feedback</h3>
          <p className="text-[11px] text-slate-400 mt-0.5">Real-time opponent progress bars</p>
        </div>
      </div>
    </div>
  );
}
