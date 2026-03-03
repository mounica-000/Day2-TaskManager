const express = require("express");
const cors = require("cors");
require("dotenv").config();
const db = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "Server is running" });
});

// GET all tasks
app.get("/api/tasks", async (req, res) => {
  try {
    const result = await db.query(`SELECT * FROM tasks ORDER BY id ASC`);
    res.status(200).json(result.rows);
  } catch (err) {
    console.error("Error fetching tasks:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Add new task
app.post("/api/tasks", async (req, res) => {
  try {
    const title = req.body.title;
    console.log("Received title:", title);
    if (!title || typeof title !== "string" || title.trim() === "") {
      return res
        .status(400)
        .json({ error: "Title is required and must be a non-empty string" });
    }
    const result = await db.query(
      `INSERT INTO tasks (title) VALUES ($1) RETURNING *`,
      [title],
    );
    if (result.rowCount === 0) {
      return res.status(400).json({ error: "Failed to create task" });
    }
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error creating task:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Update task status
app.patch("/api/tasks/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const is_complete = req.body.is_complete;
    const result = await db.query(
      `UPDATE tasks SET is_complete = $1 WHERE id = $2 RETURNING *`,
      [is_complete, id],
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error("Error updating task:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
