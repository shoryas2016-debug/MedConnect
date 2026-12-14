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
 * MedConnect - Healthcare & Doctor Appointment Single Page Application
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
