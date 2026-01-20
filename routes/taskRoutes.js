const express = require("express");
const Task = require("../taskmodel");

const router = express.Router();

/* CREATE TASK */
router.post("/create-task", async (req, res) => {
  const { title, description, status } = req.body;

  // validation
  if (!title || !description) {
    return res.status(400).json({ message: "Title and description required" });
  }

  if (status && !["pending", "failed", "success"].includes(status)) {
    return res.status(400).json({ message: "Invalid status value" });
  }

  const task = new Task({ title, description, status });
  await task.save();

  res.status(201).json({ message: "Task created", task });
});

/* LIST TASKS */
router.get("/list-tasks", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

module.exports = router;