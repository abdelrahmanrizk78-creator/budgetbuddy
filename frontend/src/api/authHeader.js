// "Bearer <token>": who is asking. Saved in the browser at login.
// Every request that needs a logged-in user adds this header
export function authHeader() {
    const token = localStorage.getItem("token");
    return { Authorization: `Bearer ${token}` };
}
