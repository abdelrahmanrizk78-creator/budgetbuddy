// One expense in the list
function ExpenseCard({ expense }) {
    // The API sends the category as { _id, name } (populate, in the model)
    const categoryName = expense.category ? expense.category.name : "No category";

    return (
        <div className="card">
            <h3>{expense.title}</h3>
            <p className="amount">{expense.amount.toFixed(2)} EGP</p>
            <p>
                {categoryName} · {new Date(expense.date).toLocaleDateString()}
            </p>
        </div>
    );
}

export default ExpenseCard;
