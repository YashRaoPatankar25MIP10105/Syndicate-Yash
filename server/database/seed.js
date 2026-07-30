const connectDB = require("./db");

async function seedDatabase() {

    const db = await connectDB();

    const count = await db.get(
        "SELECT COUNT(*) AS total FROM schedules"
    );

    if (count.total === 0) {

        await db.run(`
            INSERT INTO schedules
            (faculty_name,day,time_slot,room_number,status)

            VALUES

            ('Dr Sharma','Monday','9-10','A101','Available'),

            ('Dr Mehta','Monday','10-11','B203','Busy'),

            ('Dr Singh','Tuesday','11-12','C104','Available'),

            ('Dr Patel','Wednesday','2-3','A203','Busy'),

            ('Dr Khan','Friday','1-2','B101','Available')
        `);

        console.log("✅ Dummy data inserted");
    }

}

module.exports = seedDatabase;
const connectDB = require("./db");

async function seedDatabase() {
  const db = await connectDB();

  const faculty = [
    ["Dr Sharma", "CSE", "A-101", "Available", "2:00 PM"],
    ["Dr Mehta", "ECE", "B-204", "Busy", "3:30 PM"],
    ["Dr Verma", "IT", "C-110", "Available", "1:30 PM"],
    ["Dr Singh", "AIML", "D-205", "Meeting", "4:00 PM"]
  ];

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