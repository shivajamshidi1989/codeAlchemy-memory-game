# codeAlchemy-memory-game

## Week 1 Milestone

### Completed

- **SQLite Database (`db.js`):** Configured `./memory-game.db`, created the `cards` table, and added a seeding guard so 8 unique cards (`Sun`, `Moon`, `Star`, `Diamond`, `Comet`, `Crown`, `Anchor`, `Compass`) are inserted only once.
- **Backend API (`server.js`):** Set up an Express server with CORS enabled on `http://localhost:3000` and a `GET /api/cards` endpoint that serves card data from SQLite.
- **Frontend UI (`game-page.html`, `game-page.css`):** Built the responsive 4×4 Orbit-themed game layout with header stats (`Reveals`, `Level`, `Timer`), 3D card flip animations, status messages, and a restart control.
- **Game Logic (`game-page.js`):** Wired up fetching cards from the API, Fisher-Yates shuffling for 8 pairs (16 cards), reveal tracking, timer controls, match checking, and board reset.

[Browser / Frontend]
game-page.html
├── styles via ──▶ game-page.css
└── runs ────────▶ game-page.js
│
│ 1. GET /api/cards (fetch)
▼
[Backend / Node.js]
server.js (Express + CORS, :3000)
│
│ 2. requires & queries
▼
db.js (sqlite3)
│
│ 3. reads/seeds
▼
memory-game.db (cards table: 8 rows)
│
│ 4. JSON response (8 cards)
▼
[Browser / Frontend]
game-page.js
├── 5. duplicates (8 -> 16) & Fisher-Yates shuffles
├── 6. renders 4x4 grid into #game-board
└── 7. tracks reveals, timer, matches & restart
