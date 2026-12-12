import { useState } from "react";
import ProgressBar from "./ProgressBar.jsx";

// One category: how much is spent of its budget, and a form to edit it
function CategoryCard({ category, spent, onSave, onDelete }) {
    // Showing the card, or the edit form?
    const [editing, setEditing] = useState(false);
    const [name, setName] = useState(category.name);
    const [budget, setBudget] = useState(category.budget);
    const [error, setError] = useState("");

    const over = spent > category.budget;

    async function handleSave(event) {
        event.preventDefault();
        try {
            await onSave(category._id, { name: name, budget: Number(budget) });
            setError("");
            setEditing(false); // back to the card
        } catch (err) {
            setError(err.message);
        }
    }

    if (editing) {
        return (
            <form className="card form" onSubmit={handleSave}>
                {error && <p className="error">{error}</p>}
                <label>
                    Name
                    <input value={name} required onChange={(e) => setName(e.target.value)} />
                </label>
                <label>
                    Budget (EGP)
                    <input type="number" min="1" step="0.01" value={budget} required
                        onChange={(e) => setBudget(e.target.value)} />
                </label>
                <button type="submit">Save</button>
                <button type="button" className="secondary" onClick={() => setEditing(false)}>Cancel</button>
            </form>
        );
    }

    return (
        <div className="card">
            <h3>{category.name}</h3>
            <p>
                {spent.toFixed(2)} of {category.budget.toFixed(2)} EGP spent
            </p>
            <ProgressBar percent={(spent / category.budget) * 100} red={over} />
            {over && <p className="error">Over budget by {(spent - category.budget).toFixed(2)} EGP</p>}
            <button onClick={() => setEditing(true)}>Edit</button>
            <button onClick={() => onDelete(category._id)}>Delete</button>
        </div>
    );
}

export default CategoryCard;
