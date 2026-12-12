// Use case 2: add an expense
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { createExpense } from "../api/expenses.js";
import { getCategories } from "../api/categories.js";

function AddExpensePage() {
    // One piece of state per input
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    // Today, as "2026-12-09": the format <input type="date"> uses
    const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
    const [category, setCategory] = useState("");
    // The user's categories, for the drop-down
    const [categories, setCategories] = useState([]);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    // Once, when the page opens: load the categories
    useEffect(() => {
        getCategories()
            .then((data) => {
                setCategories(data);
                // Pick the first one, so the drop-down is never empty
                if (data.length > 0) setCategory(data[0]._id);
            })
            .catch((err) => setError(err.message));
    }, []);

    async function handleSubmit(event) {
        event.preventDefault();
        try {
            await createExpense({ title: title, amount: Number(amount), date: date, category: category });
            navigate("/expenses"); // back to the list, which shows the new one
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <form className="page form" onSubmit={handleSubmit}>
            <h2>Add an expense</h2>
            {error && <p className="error">{error}</p>}
            {categories.length === 0 && (
                <p>You have no categories yet. <Link to="/categories">Make one first</Link>.</p>
            )}
            <label>
                What did you pay for?
                <input value={title} required onChange={(e) => setTitle(e.target.value)} />
            </label>
            <label>
                Amount (EGP)
                <input type="number" min="0.01" step="0.01" value={amount} required
                    onChange={(e) => setAmount(e.target.value)} />
            </label>
            <label>
                Date
                <input type="date" value={date} required onChange={(e) => setDate(e.target.value)} />
            </label>
            <label>
                Category
                <select value={category} required onChange={(e) => setCategory(e.target.value)}>
                    {categories.map((c) => (
                        <option key={c._id} value={c._id}>{c.name}</option>
                    ))}
                </select>
            </label>
            <button type="submit">Save expense</button>
        </form>
    );
}

export default AddExpensePage;
