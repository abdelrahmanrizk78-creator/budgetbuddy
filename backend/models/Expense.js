import mongoose from "mongoose";

// The shape of one expense, e.g. "Lunch", 150 EGP, in "Food"
const expenseSchema = new mongoose.Schema({
    title: { type: String, required: true },
    amount: { type: Number, required: true },
    // No date sent? Today
    date: { type: Date, default: Date.now },
    // The _id of the category it belongs to
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
    // The _id of the user who spent it
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

// The model: our handle on the "expenses" collection
const Expense = mongoose.model("Expense", expenseSchema);

export async function getExpensesByOwner(ownerId) {
    return Expense.find({ owner: ownerId })
        // Newest first
        .sort({ date: -1 })
        // Swap the category's _id for { _id, name }, so the page can show its name
        .populate("category", "name");
}

export async function addExpense(data) {
    return Expense.create(data);
}

// Used when a category is deleted: its expenses go with it
export async function removeExpensesByCategory(categoryId) {
    return Expense.deleteMany({ category: categoryId });
}
