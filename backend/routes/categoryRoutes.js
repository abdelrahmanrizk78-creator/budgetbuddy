import express from "express";
import { requireAuth } from "../middleware/auth.js";
import {
    handleGetMine,
    handleCreate,
    handleUpdate,
    handleDelete,
} from "../controllers/categoryController.js";

// A mini app for /api/categories, mounted in server.js
const router = express.Router();

router.get("/", requireAuth, handleGetMine);
router.post("/", requireAuth, handleCreate);
router.put("/:id", requireAuth, handleUpdate);
router.delete("/:id", requireAuth, handleDelete);

export default router;
