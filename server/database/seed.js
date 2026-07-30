const connectDB = require("./db");

async function seedDatabase() {
  const db = await connectDB();

  const faculty = [
    ["Dr Sharma", "CSE", "A-101", "Available", "2:00 PM"],
    ["Dr Mehta", "ECE", "B-204", "Busy", "3:30 PM"],
    ["Dr Verma", "IT", "C-110", "Available", "1:30 PM"],
    ["Dr Singh", "AIML", "D-205", "Meeting", "4:00 PM"]
  ];

  await db.run("DELETE FROM faculty");

  for (const person of faculty) {
    await db.run(
      `INSERT INTO faculty
      (name, department, cabin, availability, available_until)
      VALUES (?, ?, ?, ?, ?)`,
      person
    );
  }

  console.log("✅ Sample faculty data inserted");
}

module.exports = seedDatabase;
