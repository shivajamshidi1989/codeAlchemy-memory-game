//Database setup for the memory game

const sqlite3 = require("sqlite3").verbose();

// Creates (or opens) a local database file
const db = new sqlite3.Database("./memory-game.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS cards (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      symbol TEXT NOT NULL,
      color TEXT NOT NULL
    )
  `);

  // 2. Check if cards already exist so we don't duplicate them on restart
  db.get("SELECT COUNT(*) AS count FROM cards", (err, row) => {
    if (err) {
      console.error("Error checking cards table:", err.message);
      return;
    }

    if (row.count === 0) {
      const stmt = db.prepare(
        "INSERT INTO cards (name, symbol, color) VALUES (?, ?, ?)",
      );

      const initialCards = [
        ["Sun", "☀", "#e8c56b"],
        ["Moon", "☾", "#b7c9e2"],
        ["Star", "★", "#f0d27a"],
        ["Diamond", "◆", "#a8d0db"],
        ["Comet", "✦", "#dfc088"],
        ["Crown", "♛", "#e3b878"],
        ["Anchor", "⚓", "#9eb8c9"],
        ["Compass", "⌖", "#c9b8e0"],
      ];

      initialCards.forEach((card) => stmt.run(card));
      stmt.finalize();
      console.log("Seeded 8 cards into the database.");
    }
  });
});

module.exports = db;
