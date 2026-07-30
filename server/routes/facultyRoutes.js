const express = require("express");
const router = express.Router();

const facultyController = require("../controllers/facultyController");

// Get all faculty
router.get("/", facultyController.getAllFaculty);

// Get faculty by ID
router.get("/:id", facultyController.getFacultyById);

// Update faculty status
router.put("/:id/status", facultyController.updateFacultyStatus);

module.exports = router;
