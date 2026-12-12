// Use case 2: every request about expenses goes through this file
import { authHeader } from "./authHeader.js";

const API = "http://localhost:3000/api/expenses";

export async function getExpenses() {
    const res = await fetch(API, { headers: authHeader() });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return data;
}

export async function createExpense(expense) {
    const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeader() },
        body: JSON.stringify(expense),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return data; // the saved expense, with its _id
}
