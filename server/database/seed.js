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
