const express = require("express");
const router = express.Router();

const Todo = require("../models/Todo");

// GET ALL TODOS
router.get("/", async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});

// ADD TODO
router.post("/", async (req, res) => {
  const todo = new Todo({
    task: req.body.task,
  });

  await todo.save();

  res.json(todo);
});

// DELETE TODO
router.delete("/:id", async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);

  res.json({
    message: "Todo Deleted",
  });
});

module.exports = router;
