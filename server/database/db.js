const sqlite3 = require("sqlite3").verbose();
const { open } = require("sqlite");

async function connectDB() {
    return open({
        filename: "./database/findmyprof.db",
        driver: sqlite3.Database
    });
}

module.exports = connectDB;
