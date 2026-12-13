import { useState, useEffect } from "react";
import { AppContext } from "./AppContextInstance";

// Deterministic ID generator helper
let idCounter = 1000;
function generateUniqueId(prefix = "id") {
  idCounter += 1;
  return `${prefix}-${idCounter}`;
}

// Default initial appointments so the app has data right out of the box
const DEFAULT_APPOINTMENTS = [
  {
    id: "apt-101",
    patientName: "John Doe",
    doctorName: "Dr. Tanishq Kamboj",
    speciality: "Cardiologist",
    date: "2026-11-05",
    time: "10:30 AM",
    status: "Confirmed",
    notes: "Routine cardiovascular checkup."
  },
  {
    id: "apt-102",
    patientName: "Jane Smith",
    doctorName: "Dr. Shorya Singla",
    speciality: "Dermatologist",
    date: "2026-11-12",
    time: "02:00 PM",
    status: "Confirmed",
    notes: "Skin allergy follow-up."
  }
];

/**
 * React Context API - Global Application State
 * Provides centralized state for:
 * 1. Appointments State with full CRUD operations (Create, Read, Update, Delete)
 * 2. User Authentication / Profile State
 * 3. Global Toast Notifications Queue
 * 
 * Data is persisted in browser localStorage so it remains after page refresh.
 */
export function AppProvider({ children }) {
  // ----------------------------------------------------
  // 1. APPOINTMENTS STATE (Full CRUD Operations)
  // ----------------------------------------------------
  const [appointments, setAppointments] = useState(() => {
    try {
      const saved = localStorage.getItem("medconnect_appointments");
      return saved ? JSON.parse(saved) : DEFAULT_APPOINTMENTS;
    } catch {
      return DEFAULT_APPOINTMENTS;
    }
  });

  // Automatically sync appointments to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem("medconnect_appointments", JSON.stringify(appointments));
  }, [appointments]);

  // [C in CRUD] CREATE Appointment
  const addAppointment = (newApp) => {
    const appointmentWithId = {
      ...newApp,
      id: generateUniqueId("apt"),
      status: "Confirmed"
    };
    setAppointments((prev) => [appointmentWithId, ...prev]);
    showToast(`Appointment booked with ${newApp.doctorName}!`, "success");
    return appointmentWithId;
  };

  // [U in CRUD] UPDATE Appointment (Reschedule date / time / notes)
  const updateAppointment = (id, updatedData) => {
    setAppointments((prev) =>
      prev.map((app) => (app.id === id ? { ...app, ...updatedData } : app))
    );
    showToast("Appointment details updated successfully!", "info");
  };

  // [D in CRUD] DELETE / CANCEL Appointment
  const cancelAppointment = (id) => {
    setAppointments((prev) => prev.filter((app) => app.id !== id));
    showToast("Appointment cancelled.", "warning");
  };

  // ----------------------------------------------------
  // 2. TOAST NOTIFICATIONS (Interactive UI Feedback)
  // ----------------------------------------------------
  const [toasts, setToasts] = useState([]);

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const showToast = (message, type = "info") => {
    const id = generateUniqueId("toast");
    const newToast = { id, message, type };
    setToasts((prev) => [...prev, newToast]);

    // Auto dismiss toast after 3.5 seconds
    setTimeout(() => {
      removeToast(id);
    }, 3500);
  };

  // ----------------------------------------------------
  // 3. USER AUTH / REGISTRATION STATE
  // ----------------------------------------------------
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("medconnect_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const registerUser = (userData) => {
    setUser(userData);
    localStorage.setItem("medconnect_user", JSON.stringify(userData));
    showToast(`Welcome, ${userData.fullName}! Registration successful.`, "success");
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem("medconnect_user");
    showToast("Logged out successfully.", "info");
  };

  // Expose state and functions to all child components
  const value = {
    // Appointments CRUD
    appointments,
    addAppointment,
    updateAppointment,
    cancelAppointment,

    // Toast Notifications
    toasts,
    showToast,
    removeToast,

    // User Profile & Authentication
    user,
    registerUser,
    logoutUser
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export default AppProvider;
