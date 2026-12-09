import { Link } from "react-router";

function NotFoundPage() {
    return (
        <div className="page">
            <h2>Page not found</h2>
            <p><Link to="/">Back home</Link></p>
        </div>
    );
}

export default NotFoundPage;
