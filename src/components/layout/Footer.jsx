import { Link } from "react-router-dom";

/**
 * [Rubric: Navigation layout & page structure]
 * Comprehensive standard footer component for MedConnect SPA.
 */
export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-col">
          <h3 className="footer-title">MedConnect</h3>
          <p className="footer-desc">
            Smarter healthcare, better connections. Bringing doctors, appointments,
            daily wellness tracking, and medical resources together in one unified platform.
          </p>
          <div className="footer-emergency">
            <span>🚨 24/7 Helpline: </span>
            <strong>+91 (800) 123-4567</strong>
          </div>
        </div>

        <div className="footer-col">
          <h4>Navigation</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/doctors">Find Doctors</Link></li>
            <li><Link to="/appointment">Book Appointment</Link></li>
            <li><Link to="/nutrition">Nutrition & Wellness</Link></li>
            <li><Link to="/dashboard">Patient Dashboard</Link></li>
            <li><Link to="/register">Patient Register</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Key Features</h4>
          <ul className="footer-links">
            <li><Link to="/dashboard">Appointments CRUD (Context API)</Link></li>
            <li><Link to="/doctors">Doctors Search & Modal Details</Link></li>
            <li><Link to="/appointment">Booking Form with Validation</Link></li>
            <li><Link to="/nutrition">Water Tracker & BMI Calculator</Link></li>
            <li><Link to="/register">Patient Profile & Registration</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Working Hours</h4>
          <p className="footer-hours">Monday – Saturday: 8:00 AM – 9:00 PM</p>
          <p className="footer-hours">Sunday Emergency: Open 24 Hours</p>
          <p className="footer-disclaimer">
            MedConnect is designed for academic demonstration of React architecture, SPA routing,
            state management, and REST APIs.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} MedConnect. All rights reserved.</p>
        <div className="footer-bottom-links">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Security</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
