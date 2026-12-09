// Use case 1: register
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { register } from "../api/auth.js";

function RegisterPage({ onLogIn }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    async function handleSubmit(event) {
        event.preventDefault();
        try {
            // Registering logs you in too: the API sends a token
            const session = await register(name, email, password);
            onLogIn(session);
            navigate("/categories"); // a new user starts by making categories
        } catch (err) {
            setError(err.message); // the API's message
        }
    }

    return (
        <form className="page form" onSubmit={handleSubmit}>
            <h2>Register</h2>
            {error && <p className="error">{error}</p>}
            <label>
                Name
                <input value={name} required onChange={(e) => setName(e.target.value)} />
            </label>
            <label>
                Email
                <input type="email" value={email} required onChange={(e) => setEmail(e.target.value)} />
            </label>
            <label>
                Password
                <input type="password" value={password} required onChange={(e) => setPassword(e.target.value)} />
            </label>
            <button type="submit">Register</button>
            <p>Already registered? <Link to="/login">Log in</Link></p>
        </form>
    );
}

export default RegisterPage;
