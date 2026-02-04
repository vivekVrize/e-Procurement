import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="not-found">
      <div>
        <div className="not-found-title">Page not found</div>
        <p>The page you requested does not exist.</p>
        <Link className="primary" to="/">
          Go back to dashboard
        </Link>
      </div>
    </div>
  );
}
