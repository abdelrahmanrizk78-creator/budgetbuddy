import { Link } from "react-router";

function HomePage({ user }) {
    return (
        <div className="page">
            {/* The automatic check looks for this id */}
            <h1 id="project-name">BudgetBuddy</h1>
            <p>
                Write down what you spend, give every category a budget, and save up for
                the things you want.
            </p>
            {user ? (
                <p>
                    Welcome back, {user.name}! <Link to="/expenses">See my expenses</Link>
                </p>
            ) : (
                <p>
                    <Link to="/register">Create an account</Link> or <Link to="/login">log in</Link> to start.
                </p>
            )}
        </div>
    );
}

export default HomePage;
