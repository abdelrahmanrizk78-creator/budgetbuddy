// Use case 4: manage budget categories
import { useEffect, useState } from "react";
import CategoryCard from "../components/CategoryCard.jsx";
import { getCategories, createCategory, updateCategory, removeCategory } from "../api/categories.js";

function CategoriesPage() {
    const [categories, setCategories] = useState([]);
    const [name, setName] = useState("");
    const [budget, setBudget] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Once, when the page opens
    useEffect(() => {
        getCategories()
            .then((data) => setCategories(data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    // Create: the API saves it and sends it back with its _id
    async function handleAdd(event) {
        event.preventDefault();
        try {
            const saved = await createCategory({ name: name, budget: Number(budget) });
            setCategories([...categories, saved]);
            setName(""); // empty the form
            setBudget("");
            setError("");
        } catch (err) {
            setError(err.message);
        }
    }

    // Update: swap the old category for the one the API sends back.
    // No try/catch here: CategoryCard catches the error and shows it
    async function saveCategory(id, changes) {
        const updated = await updateCategory(id, changes);
        setCategories(categories.map((c) => (c._id === id ? updated : c)));
    }

    async function deleteCategory(id) {
        if (!confirm("Delete this category?")) return;
        try {
            await removeCategory(id);
            setCategories(categories.filter((c) => c._id !== id));
        } catch (err) {
            alert(`Could not delete it: ${err.message}`);
        }
    }

    if (loading) return <p className="page">Loading...</p>;

    // There are no expenses yet, so nothing is spent: step 2 adds this
    const cards = categories.map((category) => (
        <CategoryCard
            key={category._id}
            category={category}
            spent={0}
            onSave={saveCategory}
            onDelete={deleteCategory}
        />
    ));

    return (
        <div>
            <h2>My categories</h2>
            <form className="page form" onSubmit={handleAdd}>
                <h3>New category</h3>
                {error && <p className="error">{error}</p>}
                <label>
                    Name, e.g. Food
                    <input value={name} required onChange={(e) => setName(e.target.value)} />
                </label>
                <label>
                    Budget (EGP)
                    <input type="number" min="1" step="0.01" value={budget} required
                        onChange={(e) => setBudget(e.target.value)} />
                </label>
                <button type="submit">Add category</button>
            </form>
            {categories.length === 0 ? (
                <p>No categories yet.</p>
            ) : (
                <div className="cards">{cards}</div>
            )}
        </div>
    );
}

export default CategoriesPage;
