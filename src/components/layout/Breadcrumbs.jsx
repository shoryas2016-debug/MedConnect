import { Link, useLocation } from "react-router-dom";

/**
 * [Rubric: Navigation layout & page structure]
 * Breadcrumbs indicator to assist user orientation across the multi-page SPA.
 */
export function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  if (pathnames.length === 0) return null;

  const routeNameMap = {
    doctors: "Doctors & Specialists",
    appointment: "Book Appointment",
    nutrition: "Nutrition & Habits",
    dashboard: "Patient Dashboard",
    register: "Patient Registration"
  };

  return (
    <nav className="breadcrumbs" aria-label="breadcrumb">
      <div className="breadcrumbs-container">
        <Link to="/" className="breadcrumb-link">
          Home
        </Link>
        {pathnames.map((value, index) => {
          const to = `/${pathnames.slice(0, index + 1).join("/")}`;
          const isLast = index === pathnames.length - 1;
          const label = routeNameMap[value] || value;

          return (
            <span key={to} className="breadcrumb-segment">
              <span className="breadcrumb-separator">›</span>
              {isLast ? (
                <span className="breadcrumb-current" aria-current="page">
                  {label}
                </span>
              ) : (
                <Link to={to} className="breadcrumb-link">
                  {label}
                </Link>
              )}
            </span>
          );
        })}
      </div>
    </nav>
  );
}

export default Breadcrumbs;
