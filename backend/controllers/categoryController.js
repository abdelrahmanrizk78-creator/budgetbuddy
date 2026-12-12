// Use case 4: manage budget categories
import {
    getCategoriesByOwner,
    getCategoryById,
    addCategory,
    updateCategory,
    removeCategory,
} from "../models/Category.js";
import { removeExpensesByCategory } from "../models/Expense.js";

// GET /api/categories: only the logged-in user's categories
export async function handleGetMine(req, res) {
    res.json(await getCategoriesByOwner(req.user.id));
}

// POST /api/categories
export async function handleCreate(req, res) {
    const data = req.body || {};
    const budget = Number(data.budget); // "abc" becomes NaN
    if (!data.name || isNaN(budget) || budget <= 0) {
        return res.status(400).json({ error: "name and a budget above 0 are required" });
    }
    const category = await addCategory({
        name: data.name,
        budget: budget,
        owner: req.user.id,
    });
    res.status(201).json(category);
}

// PUT /api/categories/:id: rename it, or change its budget
export async function handleUpdate(req, res) {
    const data = req.body || {};
    const budget = Number(data.budget);
    if (!data.name || isNaN(budget) || budget <= 0) {
        return res.status(400).json({ error: "name and a budget above 0 are required" });
    }
    const category = await getCategoryById(req.params.id);
    if (!category) {
        return res.status(404).json({ error: "Category not found" });
    }
    if (String(category.owner) !== req.user.id) {
        return res.status(403).json({ error: "This is not your category" });
    }
    const updated = await updateCategory(req.params.id, { name: data.name, budget: budget });
    res.json(updated);
}

// DELETE /api/categories/:id: the category, and every expense in it
export async function handleDelete(req, res) {
    const category = await getCategoryById(req.params.id);
    if (!category) {
        return res.status(404).json({ error: "Category not found" });
    }
    if (String(category.owner) !== req.user.id) {
        return res.status(403).json({ error: "This is not your category" });
    }
    // An expense can't point to a category that no longer exists
    await removeExpensesByCategory(req.params.id);
    await removeCategory(req.params.id);
    res.status(204).end();
}
