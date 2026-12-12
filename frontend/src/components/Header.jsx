import { Link } from "react-router";

function Header({ user, onLogOut }) {
    return (
        <header className="header">
            <p className="logo">BudgetBuddy</p>
            <nav>
                <Link to="/">Home</Link>
                <Link to="/expenses">Expenses</Link>
                <Link to="/categories">Categories</Link>
                {user ? (
                    <>
                        <span>Hi, {user.name}</span>
                        <button onClick={onLogOut}>Log out</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Log in</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </nav>
        </header>
    );
}

export default Header;
