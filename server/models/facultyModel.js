const connectDB = require("../database/db");

// Get all faculty
async function getAllFaculty() {
    const db = await connectDB();

    return await db.all("SELECT * FROM faculty ORDER BY name");
}

// Get one faculty
async function getFacultyById(id) {
    const db = await connectDB();

    return await db.get(
        "SELECT * FROM faculty WHERE id = ?",
        [id]
    );
}

// Update availability
async function updateFacultyStatus(id, availability, availableUntil) {
    const db = await connectDB();

    return await db.run(
        `UPDATE faculty
         SET availability = ?,
             available_until = ?
         WHERE id = ?`,
        [availability, availableUntil, id]
    );
}

module.exports = {
    getAllFaculty,
    getFacultyById,
    updateFacultyStatus,
};
