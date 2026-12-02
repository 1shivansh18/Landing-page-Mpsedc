import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="inner-page">
      <div className="container">
        <div className="inner-page-content d-flex flex-column gap-3">
          <span className="inner-page-kicker badge rounded-pill">
            Page not found
          </span>
          <h1>This page is not available</h1>
          <p>Use the site navigation to open a published section.</p>
          <Link className="btn inner-primary-button" to="/">
            Return to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
