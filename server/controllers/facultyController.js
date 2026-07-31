const facultyModel = require("../models/facultyModel");

// GET /faculty
async function getAllFaculty(req, res) {
    try {
        const faculty = await facultyModel.getAllFaculty();
        res.json(faculty);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to fetch faculty."
        });
    }
}

// GET /faculty/:id
async function getFacultyById(req, res) {
    try {
        const faculty = await facultyModel.getFacultyById(req.params.id);

        if (!faculty) {
            return res.status(404).json({
                message: "Faculty not found."
            });
        }

        res.json(faculty);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to fetch faculty."
        });
    }
}

// PUT /faculty/:id/status
async function updateFacultyStatus(req, res) {

    const { availability, available_until } = req.body;

    try {

        await facultyModel.updateFacultyStatus(
            req.params.id,
            availability,
            available_until
        );

        res.json({
            message: "Faculty status updated successfully."
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Unable to update faculty status."
        });

    }

}

module.exports = {
    getAllFaculty,
    getFacultyById,
    updateFacultyStatus
};
