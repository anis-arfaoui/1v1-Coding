/**
 * Lobby Screen Component (Waiting Room & Player Slots - Sprint 3)
 * Responsible Member: Djerbouaa Zakaria (Frontend & UI Polish Specialist)
 */

import React, { useState } from 'react';
import { Copy, Check, Share2, Users, Loader2, ArrowLeft, Swords, Shield } from 'lucide-react';

export default function LobbyScreen({
  roomCode,
  difficulty = 'any',
  players = [],
  myId,
  onLeaveRoom
}) {
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const inviteUrl = `${window.location.origin}${window.location.pathname}?join=${roomCode}`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(roomCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(inviteUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const hostPlayer = players.find((p) => p.isHost) || players[0];
  const guestPlayer = players.find((p) => !p.isHost && p !== hostPlayer);

  return (
    <div className="flex min-h-[calc(100vh-65px)] flex-col items-center justify-center px-4 py-8 sm:px-6">
      <div className="w-full max-w-xl">
        {/* Navigation & Header */}
        <div className="mb-6 flex items-center justify-between">
          <button
            onClick={onLeaveRoom}
            className="flex items-center space-x-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Cancel and return to home</span>
          </button>

          <span className="inline-flex items-center space-x-1 rounded-full bg-slate-900 border border-slate-800 px-3 py-1 text-xs font-medium text-slate-300">
            <span className="capitalize">Difficulty: {difficulty}</span>
          </span>
        </div>

        {/* Room Code Showcase */}
        <div className="glass-panel rounded-3xl border border-slate-800 p-6 sm:p-8 text-center shadow-2xl mb-6 bg-slate-900/60">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
            Multiplayer Match Code
          </p>
          <div className="select-all font-mono text-4xl sm:text-5xl font-black tracking-widest text-cyan-400 mb-6 drop-shadow-[0_0_20px_rgba(6,182,212,0.3)]">
            {roomCode}
          </div>

          {/* Quick Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={handleCopyCode}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 px-4 py-2.5 text-xs font-bold text-white transition-all cursor-pointer"
            >
              {copiedCode ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              <span>{copiedCode ? 'Code Copied!' : 'Copy Code'}</span>
            </button>

            <button
              onClick={handleCopyLink}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 px-4 py-2.5 text-xs font-bold text-cyan-400 transition-all cursor-pointer"
            >
              {copiedLink ? <Check className="h-4 w-4 text-emerald-400" /> : <Share2 className="h-4 w-4" />}
              <span>{copiedLink ? 'Invite Link Copied!' : 'Copy Direct Link'}</span>
            </button>
          </div>
        </div>

        {/* Player Slots (2 Players Max) */}
        <div className="space-y-3 mb-6">
          {/* Slot 1: Host */}
          <div className="glass-panel flex items-center justify-between rounded-2xl border border-slate-800 p-4 bg-slate-900/40">
            <div className="flex items-center space-x-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                <Swords className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-bold text-white">
                    {hostPlayer ? hostPlayer.nickname : 'Connecting...'}
                  </span>
                  {hostPlayer && hostPlayer.id === myId && (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                      YOU
                    </span>
                  )}
                </div>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Shield className="h-3 w-3 text-cyan-400 inline" /> Room Host
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-1.5 text-xs font-medium text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Ready</span>
            </div>
          </div>

          {/* Slot 2: Guest / Opponent */}
          <div className={`glass-panel flex items-center justify-between rounded-2xl border p-4 transition-all ${
            guestPlayer
              ? 'border-slate-800 bg-slate-900/40'
              : 'border-dashed border-slate-800 bg-slate-950/40'
          }`}>
            <div className="flex items-center space-x-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                guestPlayer
                  ? 'bg-purple-500/20 text-purple-400 border-purple-500/30'
                  : 'bg-slate-900 text-slate-600 border-slate-800'
              }`}>
                <Users className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className={`text-sm font-bold ${guestPlayer ? 'text-white' : 'text-slate-500'}`}>
                    {guestPlayer ? guestPlayer.nickname : 'Waiting for Opponent...'}
                  </span>
                  {guestPlayer && guestPlayer.id === myId && (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                      YOU
                    </span>
                  )}
                </div>
                <span className="text-xs text-slate-500">
                  {guestPlayer ? 'Challenger' : 'Share room code to invite a friend'}
                </span>
              </div>
            </div>

            {guestPlayer ? (
              <div className="flex items-center space-x-1.5 text-xs font-medium text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Ready</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2 text-xs text-slate-500">
                <Loader2 className="h-4 w-4 animate-spin text-cyan-400" />
                <span>Waiting...</span>
              </div>
            )}
          </div>
        </div>

        {/* Status Callout */}
        <div className="rounded-xl bg-slate-900/40 border border-slate-800 p-3 text-center text-xs text-slate-400">
          {players.length === 2 ? (
            <span className="text-emerald-400 font-semibold animate-pulse">
              Both contenders connected! Initializing countdown...
            </span>
          ) : (
            <span>Send the room code to your peer. Match begins automatically once joined.</span>
          )}
        </div>
      </div>
    </div>
  );
}
