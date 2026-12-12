import express from "express";
import cors from "cors";
import { connectDB } from "./db.js";
import authRoutes from "./routes/authRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import expenseRoutes from "./routes/expenseRoutes.js";

const app = express();

// ========== MIDDLEWARE ==========
// Print every request in the terminal, e.g. "POST /api/expenses"
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});
// Turn the JSON body of a request into req.body
app.use(express.json());
// Let our React app, on another port, read our answers
app.use(cors());

// ========== ROUTES ==========
app.get("/", (req, res) => {
    res.send("Welcome to the BudgetBuddy API");
});
// Is the API up? The automatic check calls this
app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
});
app.use("/api/auth", authRoutes); // Use case 1: register and log in
app.use("/api/categories", categoryRoutes);
app.use("/api/expenses", expenseRoutes); // Use case 2: add an expense

// ========== START ==========
await connectDB();
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
