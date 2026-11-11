# 📜 Socket.IO Event Contract (Sprint 2)
**Responsible Member:** Arfaoui Mohamed Anis (Integration, Data, and Testing Developer)

This document formalizes the real-time event protocol between the backend server (Brik Djalel) and the frontend React client (Djerbouaa Zakaria) for **Sprint 2: Coding Challenge and Match Logic**.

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

### `countdown_tick` (US-05)
Broadcasted every 1000ms during the 3-second pre-match sequence (`seconds`: 3, 2, 1, 0).
```json
{
  "seconds": 3
}
```

### `game_start` (US-05)
Broadcasted simultaneously to both players when countdown concludes.
```json
{
  "problem": {
    "id": "sum-two-numbers",
    "title": "Sum of Two Numbers",
    "difficulty": "easy",
    "timeLimit": 300,
    "description": "Write a function solve(a, b) that returns the sum...",
    "example": { "input": "[3, 5]", "output": "8" },
    "starterCode": "function solve(a, b) {\n  // Your code here\n}",
    "tests": [{ "input": [3, 5], "output": 8 }],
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

### `timer_tick` (Authoritative Clock)
Broadcasted by the server every 1 second to sync both countdown clocks.
```json
{
  "timeRemaining": 299,
  "totalTime": 300
}
```

### `hint_unlocked` (US-09)
Broadcasted when the match clock reaches 1/3 and 2/3 elapsed time milestones.
```json
{
  "hintIndex": 1,
  "text": "Remember that JavaScript numbers can be added directly using the + operator."
}
```

### `opponent_progress` (US-07)
Sent to the competing player when their opponent runs tests.
```json
{
  "playerId": "socket_1",
  "nickname": "Alice",
  "testsPassed": 3,
  "totalTests": 5
}
```

### `game_over` (US-08 & US-09)
Emitted atomically by the server upon win, draw, or forfeit.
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

### `error_message`
Sent to a client when a validation fails.
```json
{
  "type": "ROOM_FULL",
  "message": "Room \"WU7RRV\" is already full (2/2 players)."
}
```
