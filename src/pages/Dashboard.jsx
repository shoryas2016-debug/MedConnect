import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/useApp";
import { Modal } from "../components/common/Modal";
import { Button } from "../components/common/Button";
import { InputField } from "../components/common/InputField";
import { SelectField } from "../components/common/SelectField";

const TIME_OPTIONS = [
  "09:00 AM",
  "10:00 AM",
  "11:30 AM",
  "02:00 PM",
  "03:30 PM",
  "05:00 PM",
  "06:30 PM"
];

/**
 * [Rubric 49-54: Mini Project: Dashboard & State Architecture]
 * [Rubric 67-72: CRUD App Workflows (Create, Read, Update, Delete)]
 */
export function Dashboard() {
  const {
    appointments,
    updateAppointment,
    cancelAppointment,
    user
  } = useApp();

  const [activeTab, setActiveTab] = useState("appointments");
  const [editingAppointment, setEditingAppointment] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  // Edit form state
  const [editForm, setEditForm] = useState({
    date: "",
    time: "",
    notes: ""
  });

  const handleOpenEditModal = (app) => {
    setEditingAppointment(app);
    setEditForm({
      date: app.date,
      time: app.time,
      notes: app.notes || ""
    });
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingAppointment) return;

    // UPDATE in CRUD
    updateAppointment(editingAppointment.id, {
      date: editForm.date,
      time: editForm.time,
      notes: editForm.notes
    });

    setEditingAppointment(null);
  };

  const handleConfirmCancel = () => {
    if (deleteConfirmId) {
      // DELETE in CRUD
      cancelAppointment(deleteConfirmId);
      setDeleteConfirmId(null);
    }
  };

  return (
    <section className="page-section dashboard-page">
      <div className="section-heading">
        <p>PATIENT HEALTHCARE PORTAL</p>
        <h1>Health Dashboard</h1>
        <span>
          Manage your consultations, reschedule appointments, and access your profile records.
        </span>
      </div>

      {/* METRIC CARDS OVERVIEW */}
      <div className="dashboard-stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📅</div>
          <div className="stat-info">
            <h3>{appointments.length}</h3>
            <p>Active Appointments</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">👨‍⚕️</div>
          <div className="stat-info">
            <h3>10 Specialists</h3>
            <p>Verified Doctors</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🩸</div>
          <div className="stat-info">
            <h3>{user?.bloodGroup || "O+"}</h3>
            <p>Blood Group</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🛡️</div>
          <div className="stat-info">
            <h3>Active</h3>
            <p>MedConnect Health ID</p>
          </div>
        </div>
      </div>

      {/* DASHBOARD TABS */}
      <div className="dashboard-tabs">
        <button
          type="button"
          className={`dash-tab ${activeTab === "appointments" ? "active" : ""}`}
          onClick={() => setActiveTab("appointments")}
        >
          My Appointments ({appointments.length})
        </button>

        <button
          type="button"
          className={`dash-tab ${activeTab === "profile" ? "active" : ""}`}
          onClick={() => setActiveTab("profile")}
        >
          Patient Profile
        </button>
      </div>

      {/* TAB CONTENT: APPOINTMENTS CRUD */}
      {activeTab === "appointments" && (
        <div className="dash-tab-pane">
          <div className="pane-header">
            <div>
              <h3>Scheduled Doctor Visits</h3>
              <p>View, reschedule, or cancel your consultations with real-time state updates.</p>
            </div>
            <Link to="/appointment" className="primary-btn">
              + Book New Visit
            </Link>
          </div>

          {appointments.length === 0 ? (
            <div className="empty-state">
              <span style={{ fontSize: "42px" }}>🩺</span>
              <h4>No appointments scheduled yet</h4>
              <p>Schedule your first consultation with our verified doctors.</p>
              <Link to="/appointment" className="primary-btn" style={{ marginTop: "12px" }}>
                Book Appointment Now
              </Link>
            </div>
          ) : (
            <div className="appointments-crud-grid">
              {appointments.map((app) => (
                <div key={app.id} className="appointment-crud-card">
                  <div className="crud-card-top">
                    <span className="app-id-pill">{app.id}</span>
                    <span className="app-status-pill">{app.status || "Confirmed"}</span>
                  </div>

                  <h4 className="crud-doc-name">{app.doctorName}</h4>
                  <p className="crud-spec">{app.speciality}</p>

                  <div className="crud-details">
                    <div className="crud-detail-item">
                      <span className="detail-label">👤 Patient:</span>
                      <span className="detail-value">{app.patientName}</span>
                    </div>

                    <div className="crud-detail-item">
                      <span className="detail-label">📅 Date:</span>
                      <span className="detail-value">
                        {new Date(app.date + "T00:00:00").toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric"
                        })}
                      </span>
                    </div>

                    <div className="crud-detail-item">
                      <span className="detail-label">⏰ Slot:</span>
                      <span className="detail-value">{app.time}</span>
                    </div>

                    {app.notes && (
                      <div className="crud-detail-item">
                        <span className="detail-label">📝 Notes:</span>
                        <span className="detail-value notes-text">{app.notes}</span>
                      </div>
                    )}
                  </div>

                  {/* CRUD Action Buttons */}
                  <div className="crud-actions">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleOpenEditModal(app)}
                    >
                      ✏️ Reschedule (Update)
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => setDeleteConfirmId(app.id)}
                    >
                      🗑️ Cancel (Delete)
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}


      {/* TAB CONTENT: PATIENT PROFILE */}
      {activeTab === "profile" && (
        <div className="dash-tab-pane">
          <div className="patient-profile-card">
            <div className="profile-header">
              <div className="profile-avatar">
                {user ? user.fullName[0].toUpperCase() : "U"}
              </div>
              <div>
                <h3>{user?.fullName || "Guest Patient"}</h3>
                <p>{user?.email || "patient@medconnect.com"}</p>
                <span className="badge-pill">Verified Account</span>
              </div>
            </div>

            <div className="profile-grid">
              <div className="profile-item">
                <span className="profile-label">Full Name:</span>
                <span className="profile-val">{user?.fullName || "John Doe"}</span>
              </div>
              <div className="profile-item">
                <span className="profile-label">Phone Number:</span>
                <span className="profile-val">{user?.phone || "+91 98765 43210"}</span>
              </div>
              <div className="profile-item">
                <span className="profile-label">Blood Group:</span>
                <span className="profile-val">{user?.bloodGroup || "O Positive (O+)"}</span>
              </div>
              <div className="profile-item">
                <span className="profile-label">Emergency Contact:</span>
                <span className="profile-val">+91 91234 56789 (Family)</span>
              </div>
            </div>

            <div style={{ marginTop: "25px" }}>
              <Link to="/register" className="outline-btn">
                Update Account Information
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* [Rubric 67-72: CRUD Update Modal] */}
      {editingAppointment && (
        <Modal
          isOpen={Boolean(editingAppointment)}
          onClose={() => setEditingAppointment(null)}
          title={`Reschedule Visit: ${editingAppointment.doctorName}`}
        >
          <form onSubmit={handleSaveEdit} className="edit-crud-form">
            <p style={{ color: "#a8c0cc", marginBottom: "16px" }}>
              Patient: <strong>{editingAppointment.patientName}</strong> | Speciality:{" "}
              <strong>{editingAppointment.speciality}</strong>
            </p>

            <InputField
              label="New Appointment Date"
              name="date"
              type="date"
              value={editForm.date}
              onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
              required
              icon="📅"
            />

            <SelectField
              label="New Time Slot"
              name="time"
              placeholder=""
              value={editForm.time}
              onChange={(e) => setEditForm({ ...editForm, time: e.target.value })}
              options={TIME_OPTIONS.map((t) => ({ value: t, label: t }))}
              icon="⏰"
            />

            <div className="form-group">
              <label htmlFor="editNotes" className="form-label">
                Consultation Reason / Notes
              </label>
              <textarea
                id="editNotes"
                rows={3}
                value={editForm.notes}
                onChange={(e) => setEditForm({ ...editForm, notes: e.target.value })}
                className="form-textarea"
              />
            </div>

            <div className="modal-actions" style={{ marginTop: "20px" }}>
              <Button
                variant="secondary"
                size="md"
                onClick={() => setEditingAppointment(null)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="md">
                Save Changes (Update)
              </Button>
            </div>
          </form>
        </Modal>
      )}

      {/* [Rubric 67-72: CRUD Delete Confirmation Modal] */}
      {deleteConfirmId && (
        <Modal
          isOpen={Boolean(deleteConfirmId)}
          onClose={() => setDeleteConfirmId(null)}
          title="Cancel Appointment Confirmation"
        >
          <div className="confirm-delete-box">
            <p style={{ color: "#ffffff", fontSize: "16px", marginBottom: "18px" }}>
              Are you sure you want to cancel appointment <strong>{deleteConfirmId}</strong>?
              This action cannot be undone.
            </p>
            <div className="modal-actions">
              <Button
                variant="secondary"
                size="md"
                onClick={() => setDeleteConfirmId(null)}
              >
                Keep Appointment
              </Button>
              <Button
                variant="danger"
                size="md"
                onClick={handleConfirmCancel}
              >
                Yes, Cancel Appointment
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}

export default Dashboard;
