const connectDB = require("./db");

async function createTables() {

    const db = await connectDB();

    await db.exec(`
        CREATE TABLE IF NOT EXISTS schedules (

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            faculty_name TEXT NOT NULL,

            day TEXT NOT NULL,

            time_slot TEXT NOT NULL,

            room_number TEXT NOT NULL,

            status TEXT NOT NULL

        );
    `);

    console.log("✅ schedules table created");
}

module.exports = createTables;
