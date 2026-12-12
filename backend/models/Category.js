import mongoose from "mongoose";

// The shape of one budget category, e.g. "Food" with a budget of 3000
const categorySchema = new mongoose.Schema({
    name: { type: String, required: true },
    // How much the user plans to spend in this category
    budget: { type: Number, required: true },
    // The _id of the user who made it
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

// The model: our handle on the "categories" collection
const Category = mongoose.model("Category", categorySchema);

// Only this user's categories, never anyone else's
export async function getCategoriesByOwner(ownerId) {
    return Category.find({ owner: ownerId });
}

export async function getCategoryById(id) {
    if (!mongoose.isValidObjectId(id)) return null;
    return Category.findById(id);
}

export async function addCategory(data) {
    return Category.create(data);
}

export async function updateCategory(id, data) {
    if (!mongoose.isValidObjectId(id)) return null;
    return Category.findByIdAndUpdate(id, data, { returnDocument: "after" });
}

export async function removeCategory(id) {
    if (!mongoose.isValidObjectId(id)) return null;
    return Category.findByIdAndDelete(id);
}
