const express = require("express");
const db = require("./dbconnection/dbconn");
const user = require("./models/todos/user");
const Todo = require("./models/todos/todo");
const sub_todo = require("./models/todos/sub_todo");
const app = express();
const port = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.post("/signup", async (req, res) => {
  const { username, email, password } = req.body;

  try {
    const newUser = new user({ username, email, password });
    await newUser.save();
    res.status(201).json({ message: "User created!" });
  } catch (error) {
    res.status(500).json({ message: "Error creating user" });
  }
});

// create a new todo
app.post("/todos", async (req, res) => {
  try {
    const todo = new Todo(req.body);
    await todo.save();
    res.status(201).json(todo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
// app.post("/subtodos", async (req, res) => {
//   try {
//     const todo = new sub_todo(req.body);
//     await todo.save();
//     res.status(201).json(todo);
//   } catch (error) {
//     res.status(400).json({ error: error.message });
//   }
// });

app.post("/subtodos", async (req, res) => {
  try {
    const { content, complete, todoId, createdBy } = req.body;

    const subTodo = new sub_todo({
      content,
      complete,
      todo: todoId,
      createdBy,
    });
    await subTodo.save();

    // Push into parent's subtodo array
    await Todo.findByIdAndUpdate(todoId, {
      $push: { subtodos: subTodo._id },
    });

    res.status(201).json(subTodo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// app.get("/todos/user/:userId", async (req, res) => {
//   try {
//     const userId = req.params.userId;
//     const todos = await Todo.find({ createdBy: userId });
//     res.json(todos);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });
// get all todos
// app.get("/todos", async (req, res) => {
//   try {
//     const todos = await Todo.find();
//     res.json(todos);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

app.get("/todos", async (req, res) => {
  try {
    const todos = await Todo.find().populate("createdBy").populate("subtodos"); // 👈 This populates subtodos too
    res.json(todos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

db().then(() => {
  console.log("Connected to the database");
  app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
  });
});
