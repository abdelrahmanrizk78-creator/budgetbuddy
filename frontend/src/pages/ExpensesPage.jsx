// The list of expenses: where use case 2 shows its result
import { useEffect, useState } from "react";
import { Link } from "react-router";
import ExpenseCard from "../components/ExpenseCard.jsx";
import { getExpenses } from "../api/expenses.js";

function ExpensesPage() {
    // Empty until the API answers
    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Once, when the page opens: ask the API for my expenses
    useEffect(() => {
        getExpenses()
            .then((data) => setExpenses(data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    // Until the API answers, show only this
    if (loading) return <p className="page">Loading...</p>;
    if (error) return <p className="page error">{error}</p>;

    // Add up every amount
    let total = 0;
    for (const expense of expenses) {
        total += expense.amount;
    }

    // One card per expense
    const cards = expenses.map((expense) => (
        <ExpenseCard key={expense._id} expense={expense} />
    ));

    return (
        <div>
            <div className="toolbar">
                <h2>My expenses</h2>
                <Link className="button" to="/expenses/add">+ Add an expense</Link>
            </div>
            <p>Total spent: <strong>{total.toFixed(2)} EGP</strong></p>
            {expenses.length === 0 ? (
                <p className="page">No expenses yet. Add one!</p>
            ) : (
                <div className="cards">{cards}</div>
            )}
        </div>
    );
}

export default ExpensesPage;
