import { Link } from "react-router-dom";
import "./pages.css";

export default function NotFound() {
  return (
    <main className="main page-block">
      <div className="container">
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist or has been moved.</p>
        <Link to="/" className="btn-outline">
          Back home
        </Link>
      </div>
    </main>
  );
}
