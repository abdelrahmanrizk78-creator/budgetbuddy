// Use case 2: add an expense
import { getExpensesByOwner, addExpense } from "../models/Expense.js";
import { getCategoryById } from "../models/Category.js";

// The category must exist, and belong to the logged-in user
async function isMyCategory(categoryId, userId) {
    const category = await getCategoryById(categoryId);
    return category && String(category.owner) === userId;
}

// GET /api/expenses: only the logged-in user's expenses
export async function handleGetMine(req, res) {
    res.json(await getExpensesByOwner(req.user.id));
}

// POST /api/expenses
export async function handleCreate(req, res) {
    const data = req.body || {}; // no body sent? use an empty object
    const amount = Number(data.amount); // "abc" becomes NaN
    if (!data.title || !data.category || isNaN(amount) || amount <= 0) {
        return res.status(400).json({ error: "title, category and an amount above 0 are required" });
    }
    if (!(await isMyCategory(data.category, req.user.id))) {
        return res.status(400).json({ error: "Choose one of your own categories" });
    }
    const expense = await addExpense({
        title: data.title,
        amount: amount,
        date: data.date,
        category: data.category,
        // The owner is whoever is logged in, never what the client says
        owner: req.user.id,
    });
    res.status(201).json(expense);
}
