import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useApp } from "../../context/useApp";
import logo from "../../assets/logo.png";

/**
 * Responsive Navbar with active route indicators, appointment counter badge,
 * and user profile session controls.
 */
export function Navbar() {
  const { appointments, user, logoutUser } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="navbar-wrapper">
      <nav className="navbar">
        <Link to="/" onClick={closeMenu} className="navbar-brand">
          <img src={logo} className="logo" alt="MedConnect Logo" />
        </Link>

        {/* Desktop Nav Links */}
        <div className={`nav-links ${mobileMenuOpen ? "mobile-open" : ""}`}>
          <NavLink
            to="/"
            end
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Home
          </NavLink>

          <NavLink
            to="/doctors"
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Doctors
          </NavLink>

          <NavLink
            to="/appointment"
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Book Visit
          </NavLink>

          <NavLink
            to="/nutrition"
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Nutrition
          </NavLink>

          {/* Patient Dashboard with active appointments count badge */}
          <NavLink
            to="/dashboard"
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? "nav-link nav-badge-link active" : "nav-link nav-badge-link")}
          >
            Dashboard
            {appointments.length > 0 && (
              <span className="count-badge">{appointments.length}</span>
            )}
          </NavLink>

          {/* User Auth / Registration link */}
          {user ? (
            <div className="user-nav-profile">
              <span className="user-nav-name">👤 {user.fullName.split(" ")[0]}</span>
              <button
                type="button"
                onClick={() => {
                  logoutUser();
                  closeMenu();
                }}
                className="logout-nav-btn"
                title="Logout"
              >
                Logout
              </button>
            </div>
          ) : (
            <NavLink
              to="/register"
              onClick={closeMenu}
              className="register-nav-btn"
            >
              Register
            </NavLink>
          )}
        </div>

        {/* Mobile menu hamburger toggle button */}
        <button
          type="button"
          className="mobile-toggle"
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>
      </nav>
    </header>
  );
}

export default Navbar;
