import { useState } from "react";
import { Routes, Route, Navigate } from "react-router";
import Header from "./components/Header.jsx";
import HomePage from "./pages/HomePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import ExpensesPage from "./pages/ExpensesPage.jsx";
import AddExpensePage from "./pages/AddExpensePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import CategoriesPage from "./pages/CategoriesPage.jsx";

function App() {
    // Who is logged in. Kept in the browser, so a reload keeps it
    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem("user"))
    );

    function logIn(session) {
        localStorage.setItem("token", session.token);
        localStorage.setItem("user", JSON.stringify(session.user));
        setUser(session.user);
    }

    function logOut() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
    }

    // Logged out? These pages send you to log in instead
    const toLogin = <Navigate to="/login" />;

    return (
        <main>
            <Header user={user} onLogOut={logOut} />
            <Routes>
                <Route path="/categories" element={<CategoriesPage />} />
                <Route path="/" element={<HomePage user={user} />} />
                <Route path="/login" element={<LoginPage onLogIn={logIn} />} />
                <Route path="/register" element={<RegisterPage onLogIn={logIn} />} />
                <Route path="/expenses" element={user ? <ExpensesPage /> : toLogin} />
                <Route path="/expenses/add" element={user ? <AddExpensePage /> : toLogin} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </main>
    );
}

export default App;
