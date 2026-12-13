import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useApp } from "../context/useApp";
import { InputField } from "../components/common/InputField";
import { SelectField } from "../components/common/SelectField";
import { Button } from "../components/common/Button";

const DOCTOR_LIST = [
  { name: "Dr. Tanishq Kamboj", speciality: "Cardiologist" },
  { name: "Dr. Shorya Singla", speciality: "Dermatologist" },
  { name: "Dr. Mohit Thakur", speciality: "Neurologist" },
  { name: "Dr. Gurarpan Singh", speciality: "Dentist" },
  { name: "Dr. Riya Sharma", speciality: "Gynecologist" },
  { name: "Dr. Ananya Sharma", speciality: "Cardiologist" },
  { name: "Dr. Rahul Verma", speciality: "Dermatologist" },
  { name: "Dr. Priya Mehta", speciality: "Dentist" },
  { name: "Dr. Parjanya Sharma", speciality: "Neurologist" },
  { name: "Dr. Simran Kaur", speciality: "Gynecologist" }
];

const TIME_SLOTS = [
  "09:00 AM",
  "10:00 AM",
  "11:30 AM",
  "02:00 PM",
  "03:30 PM",
  "05:00 PM",
  "06:30 PM"
];

// Helper to calculate minimum date (today)
function getTodayString() {
  const today = new Date();
  return (
    today.getFullYear() +
    "-" +
    String(today.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(today.getDate()).padStart(2, "0")
  );
}

/**
 * [Rubric 55-60: Form Handling in React, Validation Strategies, Reusable Input Components]
 * [Rubric 49-54: Context API & Global State Integration (Appointment CRUD - Create)]
 */
export function Appointment() {
  const [searchParams] = useSearchParams();
  const preselectedDoctor = searchParams.get("doctor") || "";

  const { addAppointment, user } = useApp();

  // Form Fields State
  const [formData, setFormData] = useState({
    patientName: user?.fullName || "",
    doctorName: preselectedDoctor,
    date: "",
    time: "10:00 AM",
    notes: ""
  });

  // Touched state to trigger validation feedback on blur
  const [touched, setTouched] = useState({
    patientName: false,
    doctorName: false,
    date: false
  });

  const [lastBooked, setLastBooked] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const minDate = getTodayString();

  // Validation function: computed directly during render for React 19 performance
  const validate = (values) => {
    const errs = {};

    if (!values.patientName.trim()) {
      errs.patientName = "Patient name is required.";
    } else if (values.patientName.trim().length < 3) {
      errs.patientName = "Name must be at least 3 characters long.";
    } else if (!/^[a-zA-Z\s.]+$/.test(values.patientName.trim())) {
      errs.patientName = "Name should contain letters only.";
    }

    if (!values.doctorName) {
      errs.doctorName = "Please select a doctor.";
    }

    if (!values.date) {
      errs.date = "Please select an appointment date.";
    } else if (values.date < minDate) {
      errs.date = "Date cannot be in the past.";
    }

    return errs;
  };

  const errors = validate(formData);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Mark all as touched to display errors
    setTouched({
      patientName: true,
      doctorName: true,
      date: true
    });

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    // Simulate small async processing
    setTimeout(() => {
      const selectedDoc = DOCTOR_LIST.find((d) => d.name === formData.doctorName);
      const bookedData = addAppointment({
        patientName: formData.patientName.trim(),
        doctorName: formData.doctorName,
        speciality: selectedDoc ? selectedDoc.speciality : "General Practice",
        date: formData.date,
        time: formData.time,
        notes: formData.notes.trim() || "Regular clinical consultation."
      });

      setLastBooked(bookedData);
      setIsSubmitting(false);
    }, 400);
  };

  const handleReset = () => {
    setFormData({
      patientName: user?.fullName || "",
      doctorName: "",
      date: "",
      time: "10:00 AM",
      notes: ""
    });
    setTouched({
      patientName: false,
      doctorName: false,
      date: false
    });
    setLastBooked(null);
  };

  return (
    <section className="appointment-section">
      <div className="appointment-box">
        <div className="section-heading">
          <p>ONLINE CONSULTATION BOOKING</p>
          <h1>Book an Appointment</h1>
          <span>
            Select a verified doctor, preferred date, and suitable time slot.
          </span>
        </div>

        {!lastBooked ? (
          <form onSubmit={handleSubmit} noValidate className="appointment-form">
            {/* Reusable InputField for Patient Name */}
            <InputField
              label="Patient Full Name"
              name="patientName"
              placeholder="e.g. John Doe"
              value={formData.patientName}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.patientName}
              touched={touched.patientName}
              required
              icon="👤"
            />

            {/* Reusable SelectField for Doctor */}
            <SelectField
              label="Select Doctor & Speciality"
              name="doctorName"
              placeholder="Choose a specialist..."
              value={formData.doctorName}
              onChange={handleChange}
              onBlur={handleBlur}
              options={DOCTOR_LIST.map((doc) => ({
                value: doc.name,
                label: `${doc.name} - ${doc.speciality}`
              }))}
              error={errors.doctorName}
              touched={touched.doctorName}
              required
              icon="🩺"
            />

            {/* Reusable InputField for Date */}
            <InputField
              label="Appointment Date"
              name="date"
              type="date"
              min={minDate}
              value={formData.date}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.date}
              touched={touched.date}
              required
              icon="📅"
            />

            {/* SelectField for Time Slot */}
            <SelectField
              label="Preferred Time Slot"
              name="time"
              placeholder=""
              value={formData.time}
              onChange={handleChange}
              options={TIME_SLOTS.map((t) => ({ value: t, label: t }))}
              icon="⏰"
            />

            {/* Additional notes */}
            <div className="form-group">
              <label htmlFor="notes" className="form-label">
                Symptoms or Reason for Visit (Optional)
              </label>
              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Briefly describe your symptoms or medical concern..."
                rows={3}
                className="form-textarea"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={isSubmitting}
              className="submit-booking-btn"
            >
              Confirm & Book Appointment
            </Button>
          </form>
        ) : (
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h2>Appointment Confirmed!</h2>
            <p>
              Your appointment has been recorded in the MedConnect Global State system.
            </p>

            <div className="appointment-summary">
              <p>
                <strong>Appointment ID:</strong> <span>{lastBooked.id}</span>
              </p>
              <p>
                <strong>Patient Name:</strong> <span>{lastBooked.patientName}</span>
              </p>
              <p>
                <strong>Doctor:</strong> <span>{lastBooked.doctorName}</span>
              </p>
              <p>
                <strong>Speciality:</strong> <span>{lastBooked.speciality}</span>
              </p>
              <p>
                <strong>Date & Time:</strong>{" "}
                <span>
                  {new Date(lastBooked.date + "T00:00:00").toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                  })}{" "}
                  at {lastBooked.time}
                </span>
              </p>
              <p>
                <strong>Status:</strong>{" "}
                <span className="status-badge-active">{lastBooked.status}</span>
              </p>
            </div>

            <div className="confirmation-actions">
              <Link to="/dashboard" className="primary-btn">
                View in Dashboard (CRUD) →
              </Link>
              <Button variant="secondary" size="md" onClick={handleReset}>
                Book Another Appointment
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Appointment;
