import { Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";

// Layout Components
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Breadcrumbs } from "./components/layout/Breadcrumbs";
import { ToastContainer } from "./components/common/ToastContainer";

// Pages
import Home from "./pages/Home";
import Doctors from "./pages/Doctors";
import Appointment from "./pages/Appointment";
import Nutrition from "./pages/Nutrition";
import Dashboard from "./pages/Dashboard";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

import "./App.css";

/**
 * MedConnect - Healthcare & Doctor Appointment Single Page Application (SPA)
 * Key features for 3rd semester demonstration:
 * 1. React Router (Multi-page SPA navigation with dynamic breadcrumbs)
 * 2. React Context API (Global state management for appointments, user auth & toasts)
 * 3. Appointment Booking & Form Validation (Controlled inputs with regex checks)
 * 4. Patient Dashboard with full CRUD (Create, Read, Update/Reschedule, Delete/Cancel)
 * 5. Health & Wellness tracker (Water intake goal, daily habits & BMI calculator)
 * 6. Doctors Directory (Live debounced search, department filters & profile modal)
 */
function App() {
  return (
    <AppProvider>
      <div className="app-layout">
        {/* Persistent Multi-Page Navigation Header */}
        <Navbar />

        {/* Dynamic Route Breadcrumbs */}
        <Breadcrumbs />

        {/* Main Content View with SPA Routing */}
        <main className="main-content">
          <Routes>
            {/* Landing page with highlights and quick actions */}
            <Route path="/" element={<Home />} />

            {/* Doctors directory with search and filter */}
            <Route path="/doctors" element={<Doctors />} />

            {/* Appointment booking form with validation */}
            <Route path="/appointment" element={<Appointment />} />

            {/* Daily wellness, water tracker & habits */}
            <Route path="/nutrition" element={<Nutrition />} />

            {/* Patient portal with Appointments CRUD (Create, Read, Update, Delete) */}
            <Route path="/dashboard" element={<Dashboard />} />

            {/* Patient registration with form validation */}
            <Route path="/register" element={<Register />} />

            {/* Fallback 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        {/* Global Toast Notifications Stack */}
        <ToastContainer />

        {/* Persistent Footer */}
        <Footer />
      </div>
    </AppProvider>
  );
}

export default App;
