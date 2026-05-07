import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { getTodos, createTodo, toggleTodo } from "../controllers/todoController.js";

const router = express.Router();

router.get("/", authMiddleware, getTodos);
router.post("/", authMiddleware, createTodo);
router.put("/:id/toggle", authMiddleware, toggleTodo);

export default router;
