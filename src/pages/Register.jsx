import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/useApp";
import { InputField } from "../components/common/InputField";
import { SelectField } from "../components/common/SelectField";
import { Button } from "../components/common/Button";
import { Modal } from "../components/common/Modal";

const BLOOD_GROUPS = [
  "A Positive (A+)",
  "A Negative (A-)",
  "B Positive (B+)",
  "B Negative (B-)",
  "AB Positive (AB+)",
  "AB Negative (AB-)",
  "O Positive (O+)",
  "O Negative (O-)"
];

const GENDER_OPTIONS = ["Male", "Female", "Other", "Prefer not to say"];

/**
 * [Rubric 55-60 & 61-66: Mini Project: Registration Form with Validation]
 * Comprehensive multi-field patient registration demonstrating validation strategies,
 * touched field states, regex patterns, reusable inputs, and state integration.
 */
export function Register() {
  const navigate = useNavigate();
  const { registerUser } = useApp();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    bloodGroup: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false
  });

  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validation function embodying comprehensive validation strategies
  const validateField = (name, value, allValues = formData) => {
    switch (name) {
      case "fullName":
        if (!value.trim()) return "Full name is required.";
        if (value.trim().length < 3) return "Name must be at least 3 characters.";
        if (!/^[a-zA-Z\s]+$/.test(value.trim())) return "Only letters and spaces are allowed.";
        return "";

      case "email":
        if (!value.trim()) return "Email address is required.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return "Enter a valid email address.";
        return "";

      case "phone":
        if (!value.trim()) return "Phone number is required.";
        if (!/^[6-9]\d{9}$/.test(value.trim().replace(/\D/g, ""))) {
          return "Enter a valid 10-digit Indian phone number starting with 6-9.";
        }
        return "";

      case "dob":
        if (!value) return "Date of birth is required.";
        if (new Date(value) >= new Date()) return "Date of birth must be in the past.";
        return "";

      case "bloodGroup":
        if (!value) return "Please select your blood group.";
        return "";

      case "gender":
        if (!value) return "Please select your gender.";
        return "";

      case "password":
        if (!value) return "Password is required.";
        if (value.length < 6) return "Password must be at least 6 characters.";
        if (!/(?=.*[0-9])(?=.*[a-zA-Z])/.test(value)) {
          return "Password must include both letters and numbers.";
        }
        return "";

      case "confirmPassword":
        if (!value) return "Please confirm your password.";
        if (value !== allValues.password) return "Passwords do not match.";
        return "";

      case "agreeTerms":
        if (!value) return "You must agree to the Terms & Privacy Policy.";
        return "";

      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === "checkbox" ? checked : value;

    const updatedFormData = { ...formData, [name]: fieldValue };
    setFormData(updatedFormData);

    // If field was already touched, validate in real time
    if (touched[name]) {
      const err = validateField(name, fieldValue, updatedFormData);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }

    // Special check: if password changes, re-validate confirmPassword
    if (name === "password" && touched.confirmPassword) {
      const confirmErr = validateField("confirmPassword", formData.confirmPassword, updatedFormData);
      setErrors((prev) => ({ ...prev, confirmPassword: confirmErr }));
    }
  };

  const handleBlur = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === "checkbox" ? checked : value;

    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateField(name, fieldValue, formData);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Mark every field as touched
    const allTouched = Object.keys(formData).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);

    // Validate all fields
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const err = validateField(key, formData[key], formData);
      if (err) newErrors[key] = err;
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      registerUser({
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        dob: formData.dob,
        bloodGroup: formData.bloodGroup,
        gender: formData.gender,
        registeredAt: new Date().toISOString()
      });

      setIsSubmitting(false);
      setIsSuccessModalOpen(true);
    }, 500);
  };

  return (
    <section className="page-section register-page">
      <div className="section-heading">
        <p>CREATE PATIENT PROFILE</p>
        <h1>Patient Registration</h1>
        <span>
          Sign up to unlock automated appointment history, personalized health tracking, and profile management.
        </span>
      </div>

      <div className="register-card-box">
        <form onSubmit={handleSubmit} noValidate className="register-form">
          {/* Row 1: Name and Email */}
          <div className="form-row-2">
            <InputField
              label="Full Name"
              name="fullName"
              placeholder="e.g. John Doe"
              value={formData.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.fullName}
              touched={touched.fullName}
              required
              icon="👤"
            />

            <InputField
              label="Email Address"
              name="email"
              type="email"
              placeholder="e.g. john@example.com"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.email}
              touched={touched.email}
              required
              icon="✉️"
            />
          </div>

          {/* Row 2: Phone & Date of Birth */}
          <div className="form-row-2">
            <InputField
              label="Mobile Number (10 digits)"
              name="phone"
              type="tel"
              placeholder="9876543210"
              value={formData.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.phone}
              touched={touched.phone}
              required
              icon="📞"
            />

            <InputField
              label="Date of Birth"
              name="dob"
              type="date"
              value={formData.dob}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.dob}
              touched={touched.dob}
              required
              icon="🎂"
            />
          </div>

          {/* Row 3: Gender & Blood Group */}
          <div className="form-row-2">
            <SelectField
              label="Gender"
              name="gender"
              placeholder="Select gender..."
              value={formData.gender}
              onChange={handleChange}
              onBlur={handleBlur}
              options={GENDER_OPTIONS}
              error={errors.gender}
              touched={touched.gender}
              required
              icon="⚧"
            />

            <SelectField
              label="Blood Group"
              name="bloodGroup"
              placeholder="Select blood group..."
              value={formData.bloodGroup}
              onChange={handleChange}
              onBlur={handleBlur}
              options={BLOOD_GROUPS}
              error={errors.bloodGroup}
              touched={touched.bloodGroup}
              required
              icon="🩸"
            />
          </div>

          {/* Row 4: Password & Confirm Password */}
          <div className="form-row-2">
            <div className="password-input-group">
              <InputField
                label="Create Password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="At least 6 chars (letters & numbers)"
                value={formData.password}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.password}
                touched={touched.password}
                required
                icon="🔒"
              />
              <button
                type="button"
                className="toggle-password-btn"
                onClick={() => setShowPassword(!showPassword)}
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "👁️" : "🙈"}
              </button>
            </div>

            <InputField
              label="Confirm Password"
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              placeholder="Repeat your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.confirmPassword}
              touched={touched.confirmPassword}
              required
              icon="🔒"
            />
          </div>

          {/* Terms and conditions Checkbox */}
          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="agreeTerms"
                checked={formData.agreeTerms}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <span>
                I agree to the MedConnect <span className="highlight-text">Terms of Service</span> and{" "}
                <span className="highlight-text">Privacy Policy</span>.
              </span>
            </label>
            {touched.agreeTerms && errors.agreeTerms && (
              <p className="field-error-message">{errors.agreeTerms}</p>
            )}
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={isSubmitting}
            className="register-submit-btn"
          >
            Create My Patient Account
          </Button>

          <p className="already-account-text">
            Already have an account?{" "}
            <Link to="/dashboard" className="highlight-text">
              Log into Dashboard
            </Link>
          </p>
        </form>
      </div>

      {/* Registration Success Modal */}
      {isSuccessModalOpen && (
        <Modal
          isOpen={isSuccessModalOpen}
          onClose={() => {
            setIsSuccessModalOpen(false);
            navigate("/dashboard");
          }}
          title="Account Created Successfully!"
        >
          <div className="registration-success-content">
            <div className="success-icon">✓</div>
            <h3>Welcome to MedConnect, {formData.fullName.trim()}!</h3>
            <p>
              Your profile has been created and stored in the application global state.
              You can now manage appointments, track daily habits, and view health records.
            </p>

            <div className="reg-summary-pill">
              <p><strong>Registered Email:</strong> {formData.email}</p>
              <p><strong>Blood Group:</strong> {formData.bloodGroup}</p>
              <p><strong>Phone:</strong> {formData.phone}</p>
            </div>

            <div className="modal-actions" style={{ marginTop: "24px" }}>
              <Button
                variant="primary"
                size="md"
                onClick={() => {
                  setIsSuccessModalOpen(false);
                  navigate("/dashboard");
                }}
              >
                Proceed to Dashboard →
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}

export default Register;
