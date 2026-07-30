const createTables = require("./schema");
const seedDatabase = require("./seed");

async function initializeDatabase() {
  try {
    await createTables();
    await seedDatabase();

    console.log("✅ Database initialized successfully!");
  } catch (error) {
    console.error("❌ Error initializing database:", error);
  }
}

initializeDatabase();
