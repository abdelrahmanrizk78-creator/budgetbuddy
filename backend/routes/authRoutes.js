import express from "express";
import { handleRegister, handleLogin } from "../controllers/authController.js";

// A mini app for /api/auth, mounted in server.js
const router = express.Router();

// Open to everyone: you can't have a token before you log in
router.post("/register", handleRegister);
router.post("/login", handleLogin);

export default router;
