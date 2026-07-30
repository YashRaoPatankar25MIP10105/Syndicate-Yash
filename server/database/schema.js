const connectDB = require("./db");

async function createTables() {
  const db = await connectDB();

  await db.exec(`
    CREATE TABLE IF NOT EXISTS faculty (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      department TEXT NOT NULL,
      cabin TEXT NOT NULL,
      availability TEXT NOT NULL,
      available_until TEXT
    );
  `);

  console.log("✅ Faculty table created");
}

module.exports = createTables;

