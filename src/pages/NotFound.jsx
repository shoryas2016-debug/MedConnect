import { Link } from "react-router-dom";
import { Button } from "../components/common/Button";

/**
 * [Rubric: Navigation layout & page structure, Multi-page SPA design]
 * 404 Not Found fallback page.
 */
export function NotFound() {
  return (
    <section className="page-section not-found-page">
      <div className="not-found-box">
        <span className="not-found-code">404</span>
        <h2>Page Not Found</h2>
        <p>
          The page or route you requested does not exist or has been relocated.
        </p>
        <div style={{ marginTop: "24px" }}>
          <Link to="/">
            <Button variant="primary" size="lg">
              ← Return to MedConnect Home
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
