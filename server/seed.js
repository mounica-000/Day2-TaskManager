const db = require("./db");

const seedData = async () => {
  const query = `
        CREATE TABLE tasks (
            id SERIAL PRIMARY KEY,
            title VARCHAR(255) NOT NULL,
            is_complete BOOLEAN DEFAULT FALSE
        );

        INSERT INTO tasks (title, is_complete) VALUES 
        ('Finish Day 2 execution drill', FALSE),
        ('Review LeetCode array problems', TRUE),
        ('Update resume layout', FALSE);
    `;

  try {
    await db.query(query);
    console.log("Database seeded successfully.");
  } catch (err) {
    console.error("Error seeding database:", err);
  } finally {
    process.exit();
  }
};

seedData();
