# 📜 Socket.IO Event Contract (Sprint 3)
**Responsible Member:** Arfaoui Mohamed Anis (Execution Sandbox & QA Specialist)

This document formalizes the real-time event protocol between the backend server (Brik Djalel) and the frontend React client (Djerbouaa Zakaria) for **Sprint 3: Hardening, Deployment and Final Demo**.

---

## 1. Client-to-Server Events

### `create_room`
Sent by the host to generate a new room.
```json
{
  "nickname": "Alice",
  "difficulty": "easy" // "any" | "easy" | "medium" | "hard"
}
```

### `join_room`
Sent by the guest player to enter an existing room by its 6-character code.
```json
{
  "roomCode": "WU7RRV",
  "nickname": "Bob"
}
```

### `player_progress`
Sent whenever a player runs their code to broadcast how many tests passed.
```json
{
  "roomCode": "WU7RRV",
  "testsPassed": 3,
  "totalTests": 5
}
```

### `solved`
Sent as soon as a player's solution passes 100% of test cases.
```json
{
  "roomCode": "WU7RRV"
}
```

### `play_again`
Sent from the game-over modal when a player clicks "Request Rematch".
```json
{
  "roomCode": "WU7RRV"
}
```

### `leave_room`
Sent when a player cancels from the lobby or leaves mid-game.
```json
{
  "roomCode": "WU7RRV"
}
```

---

## 2. Server-to-Client Events

### `room_created`
Sent to the host acknowledging successful room creation.
```json
{
  "roomCode": "WU7RRV",
  "difficulty": "easy",
  "status": "waiting",
  "players": [{ "id": "socket_1", "nickname": "Alice", "isHost": true }],
  "player": { "id": "socket_1", "nickname": "Alice", "isHost": true }
}
```

### `room_joined`
Sent to the joining guest acknowledging entry.
```json
{
  "roomCode": "WU7RRV",
  "difficulty": "easy",
  "status": "waiting",
  "players": [
    { "id": "socket_1", "nickname": "Alice", "isHost": true },
    { "id": "socket_2", "nickname": "Bob", "isHost": false }
  ],
  "player": { "id": "socket_2", "nickname": "Bob", "isHost": false }
}
```

### `player_joined`
Broadcasted to all room participants when a second player enters.
```json
{
  "roomCode": "WU7RRV",
  "difficulty": "easy",
  "status": "waiting",
  "players": [
    { "id": "socket_1", "nickname": "Alice", "isHost": true },
    { "id": "socket_2", "nickname": "Bob", "isHost": false }
  ]
}
```

### `countdown_tick`
Broadcasted every 1 second during the 3-2-1 countdown.
```json
{
  "seconds": 3 // 3, 2, 1
}
```

### `game_start`
Broadcasted when the countdown reaches 0 to transition players into the arena.
```json
{
  "problem": {
    "id": 1,
    "title": "Sum of Two Numbers",
    "difficulty": "easy",
    "timeLimit": 300,
    "description": "Write a function solve(a, b)...",
    "example": { "input": "2, 3", "output": "5" },
    "starterCode": "function solve(a, b) {\n  \n}",
    "tests": [{ "input": [2, 3], "output": 5 }],
    "hintsCount": 2
  },
  "totalTime": 300,
  "timeRemaining": 300,
  "players": [
    { "id": "socket_1", "nickname": "Alice", "testsPassed": 0, "totalTests": 5 },
    { "id": "socket_2", "nickname": "Bob", "testsPassed": 0, "totalTests": 5 }
  ]
}
```

### `timer_tick`
Broadcasted every second by the server-authoritative timer clock.
```json
{
  "timeRemaining": 299,
  "totalTime": 300
}
```

### `hint_unlocked`
Dispatched when elapsed match duration passes 1/3 (Hint 1) or 2/3 (Hint 2).
```json
{
  "hintIndex": 1,
  "text": "Use the addition operator (+)."
}
```

### `opponent_progress`
Relayed to a player whenever their opponent runs code and passes test cases.
```json
{
  "playerId": "socket_2",
  "nickname": "Bob",
  "testsPassed": 3,
  "totalTests": 5
}
```

### `game_over`
Broadcasted when the match concludes via Win, Draw, or Forfeit.
```json
{
  "result": "win", // "win" | "draw" | "forfeit"
  "winnerId": "socket_1",
  "winnerNickname": "Alice",
  "elapsedSeconds": 42,
  "reason": "Alice solved all test cases first in 42 seconds!",
  "players": [...]
}
```

### `rematch_update`
Broadcasted when a player requests a rematch.
```json
{
  "readyPlayers": ["Alice"]
}
```

### `opponent_left`
Dispatched when the opponent drops connection or voluntarily cancels.
```json
{
  "message": "Bob has left the room."
}
```

### `error_message`
Returned to the client when a validation check fails.
```json
{
  "type": "ROOM_FULL", // "INVALID_NICKNAME" | "ROOM_NOT_FOUND" | "ROOM_IN_PROGRESS" | "ROOM_FULL"
  "message": "Room \"WU7RRV\" is already full (2/2 players)."
}
```
