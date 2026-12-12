import express from "express";
import { requireAuth } from "../middleware/auth.js";
import { handleGetMine, handleCreate } from "../controllers/expenseController.js";

// A mini app for /api/expenses, mounted in server.js
const router = express.Router();

// Your expenses are private: every route needs a login, so requireAuth runs first
router.get("/", requireAuth, handleGetMine);
router.post("/", requireAuth, handleCreate);

export default router;
