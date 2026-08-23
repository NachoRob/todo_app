import * as todoModel from "../models/todo.model.js";
import { getDatabaseError } from "../errors/database.error.js";

export async function read(req, res) {
  const { limit = 5, order = "ASC", page = 1 } = req.query;

  const normalizedOrder = order.toUpperCase();
  const isPageValid = Number.isInteger(Number(page)) && Number(page) > 0;

  if (!isPageValid) {
    return res.status(500).json({ message: "Invalid page number, number" });
  }
  try {
    const todos = await todoModel.findAll({ limit, normalizedOrder, page });
    return res.json(todos);
  } catch (error) {
    console.log(error);
    if (error.code) {
      const { code, message } = getDatabaseError(error.code);
      return res.status(500).json({ message });
    }
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function readById(req, res) {
  const id = req.params.id;

  try {
    const todo = await todoModel.findById(id);

    if (!todo) {
      res.status(404).json({ message: "Todo not found" });
    }
    res.json(todo);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function create(req, res) {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const newTodo = {
    title,
    done: false,
  };

  try {
    const todo = await todoModel.create(newTodo);
    return res.json(todo);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function update(req, res) {
  const id = req.params.id;

  try {
    const todo = await todoModel.update(id);
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    return res.json(todo);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function remove(req, res) {
  const id = req.params.id;
  try {
    const todo = await todoModel.remove(id);
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    return res.json({ message: "Todo deleted" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
}
