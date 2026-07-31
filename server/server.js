const cors = require("cors");
const express = require("express");
const app = express();

const facultyRoutes = require("./routes/facultyRoutes");

// Middleware
app.use(express.json());
app.use(cors());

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