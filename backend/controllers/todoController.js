import Todo from "../models/Todo.js";

export const getTodos = async (req, res) => {
  const todos = await Todo.find({ user: req.user });
  res.json(todos);
};

export const createTodo = async (req, res) => {
  const todo = await Todo.create({
    title: req.body.title,
    user: req.user
  });
  res.json(todo);
};

export const toggleTodo = async (req, res) => {
  const todo = await Todo.findOne({ _id: req.params.id, user: req.user });

  todo.completed = !todo.completed;

  await todo.save();
  res.json(todo);
};
