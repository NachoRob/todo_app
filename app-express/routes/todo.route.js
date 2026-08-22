import { Router } from "express";

import * as todoController from "../controllers/todo.controller.js";

export const router = Router();

//get /todos
router.get("/", todoController.read);

router.get("/:id", todoController.readById);

router.post("/", todoController.create);

router.put("/:id", todoController.update);

router.delete("/:id", todoController.remove);
