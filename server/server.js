const express = require("express");
const cors = require("cors");

const app = express();

const facultyRoutes = require("./routes/facultyRoutes");

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/faculty", facultyRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("Faculty Availability API is running!");
});

// Start Server
const PORT = 3001;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});