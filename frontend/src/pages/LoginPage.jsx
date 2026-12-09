// Use case 1: log in
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { login } from "../api/auth.js";

function LoginPage({ onLogIn }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    async function handleSubmit(event) {
        // Stop the browser from reloading the page
        event.preventDefault();
        try {
            const session = await login(email, password);
            onLogIn(session); // App remembers who logged in
            navigate("/expenses");
        } catch (err) {
            setError(err.message); // the API's message
        }
    }

    return (
        <form className="page form" onSubmit={handleSubmit}>
            <h2>Log in</h2>
            {error && <p className="error">{error}</p>}
            <label>
                Email
                <input type="email" value={email} required onChange={(e) => setEmail(e.target.value)} />
            </label>
            <label>
                Password
                <input type="password" value={password} required onChange={(e) => setPassword(e.target.value)} />
            </label>
            <button type="submit">Log in</button>
            <p>No account yet? <Link to="/register">Register</Link></p>
        </form>
    );
}

export default LoginPage;
