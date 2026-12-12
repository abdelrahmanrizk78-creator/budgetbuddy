// Use case 4: every request about categories goes through this file
import { authHeader } from "./authHeader.js";

const API = "http://localhost:3000/api/categories";

export async function getCategories() {
    const res = await fetch(API, { headers: authHeader() });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return data;
}

export async function createCategory(category) {
    const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeader() },
        body: JSON.stringify(category),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return data;
}

export async function updateCategory(id, category) {
    const res = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", ...authHeader() },
        body: JSON.stringify(category),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    return data;
}

export async function removeCategory(id) {
    const res = await fetch(`${API}/${id}`, {
        method: "DELETE",
        headers: authHeader(),
    });
    if (!res.ok) throw new Error(`DELETE failed: ${res.status}`);
}
