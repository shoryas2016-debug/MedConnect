import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/useApp";
import { DOCTORS_DATA } from "../data/doctorsData";

/**
 * Modern, clean HealthTech home page for MedConnect.
 * Seamlessly integrates verified specialists, instant appointment booking,
 * patient dashboard, wellness tracker, and medical library into a clear,
 * student-friendly UI.
 */
export function Home() {
  const { appointments } = useApp();
  const navigate = useNavigate();

  // Search input and interactive suggestions state
  const [heroSearch, setHeroSearch] = useState("");
  const [searchError, setSearchError] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const SPECIALITIES = [
    { name: "Cardiology", icon: "🫀", count: "14 Doctors", link: "/doctors?speciality=Cardiologist" },
    { name: "Dermatology", icon: "🧴", count: "9 Doctors", link: "/doctors?speciality=Dermatologist" },
    { name: "Neurology", icon: "🧠", count: "8 Doctors", link: "/doctors?speciality=Neurologist" },
    { name: "Dental Care", icon: "🦷", count: "12 Doctors", link: "/doctors?speciality=Dentist" },
    { name: "Gynecology", icon: "🌸", count: "10 Doctors", link: "/doctors?speciality=Gynecologist" },
    { name: "General Medicine", icon: "🩺", count: "22 Doctors", link: "/doctors" }
  ];

  // Live filter doctors & specialties as user types
  const query = heroSearch.trim().toLowerCase();

  const matchingDoctors = query
    ? DOCTORS_DATA.filter(
        (doc) =>
          doc.name.toLowerCase().includes(query) ||
          doc.speciality.toLowerCase().includes(query) ||
          (doc.bio && doc.bio.toLowerCase().includes(query))
      ).slice(0, 4)
    : [];

  const matchingSpecialities = query
    ? SPECIALITIES.filter((s) => s.name.toLowerCase().includes(query))
    : [];

  const hasMatches = matchingDoctors.length > 0 || matchingSpecialities.length > 0;

  // Search submit handler with validation to block meaningless searches
  const handleHeroSearchSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const clean = heroSearch.trim();

    // 1. If empty
    if (!clean) {
      setSearchError("Please enter a doctor name, symptom, or specialty (e.g. Heart, Skin, Dentist).");
      setShowSuggestions(false);
      return;
    }

    // 2. If meaningless / no match found -> DO NOT REDIRECT!
    if (!hasMatches) {
      setSearchError(
        `No doctors or specialties found for "${clean}". Please enter a valid medical specialty or doctor name.`
      );
      setShowSuggestions(true);
      return;
    }

    // 3. Valid search found -> Navigate to doctors page with the query
    setSearchError("");
    setShowSuggestions(false);
    navigate(`/doctors?search=${encodeURIComponent(clean)}`);
  };

  const handleSelectSuggestion = (text) => {
    setHeroSearch(text);
    setSearchError("");
    setShowSuggestions(false);
    navigate(`/doctors?search=${encodeURIComponent(text)}`);
  };

  return (
    <div className="home-wrapper">
      {/* 1. HERO SECTION */}
      <section className="home-hero">
        <div className="hero-container">
          <div className="home-content">
            <div className="hero-badge">
              <span className="badge-pulse"></span>
              <span>Healthcare Portal • Trusted by Patients & Doctors</span>
            </div>

            <h1 className="hero-title">
              Your Health,
              <br />
              <span className="hero-gradient">Connected & Simplified.</span>
            </h1>

            <p className="hero-description">
              Book consultations with top verified specialists, track your daily wellness
              and hydration goals, and manage your appointments seamlessly in one unified portal.
            </p>

            {/* Live Search Bar in Hero with Real-Time Validation */}
            <div className="hero-search-wrapper">
              <form onSubmit={handleHeroSearchSubmit} className="hero-search-bar">
                <span className="search-bar-icon">🔍</span>
                <input
                  type="text"
                  placeholder="Search specialists, clinics, or symptoms (e.g. Cardiologist, Skin, Heart)..."
                  value={heroSearch}
                  onChange={(e) => {
                    const val = e.target.value;
                    setHeroSearch(val);
                    setSearchError("");
                    setShowSuggestions(val.trim().length > 0);
                  }}
                  onFocus={() => {
                    if (heroSearch.trim().length > 0) setShowSuggestions(true);
                  }}
                  className="hero-search-input"
                />
                {heroSearch && (
                  <button
                    type="button"
                    className="clear-search-btn"
                    onClick={() => {
                      setHeroSearch("");
                      setSearchError("");
                      setShowSuggestions(false);
                    }}
                    style={{
                      marginRight: "10px",
                      background: "none",
                      border: "none",
                      color: "#7294a6",
                      cursor: "pointer",
                      fontSize: "16px"
                    }}
                    title="Clear search"
                  >
                    ✕
                  </button>
                )}
                <button type="submit" className="hero-search-btn">
                  Find Care →
                </button>
              </form>

              {/* Error message when search query is meaningless */}
              {searchError && (
                <div className="hero-search-error">
                  <span>⚠️</span>
                  <span>{searchError}</span>
                </div>
              )}

              {/* Live Autocomplete Suggestions Dropdown */}
              {showSuggestions && heroSearch.trim().length > 0 && (
                <div className="hero-search-dropdown">
                  {hasMatches ? (
                    <>
                      {matchingDoctors.length > 0 && (
                        <div className="suggestion-group">
                          <span className="suggestion-label">👨‍⚕️ Matching Doctors:</span>
                          {matchingDoctors.map((doc) => (
                            <div
                              key={doc.id}
                              className="suggestion-item"
                              onClick={() => handleSelectSuggestion(doc.name)}
                            >
                              <div className="suggestion-item-main">
                                <strong>{doc.name}</strong>
                                <span className="suggestion-spec">{doc.speciality}</span>
                              </div>
                              <span className="suggestion-arrow">View Profile →</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {matchingSpecialities.length > 0 && (
                        <div className="suggestion-group">
                          <span className="suggestion-label">🏥 Departments:</span>
                          {matchingSpecialities.map((s) => (
                            <div
                              key={s.name}
                              className="suggestion-item"
                              onClick={() => handleSelectSuggestion(s.name)}
                            >
                              <div className="suggestion-item-main">
                                <span>{s.icon}</span>
                                <strong>{s.name}</strong>
                              </div>
                              <span className="suggestion-arrow">Explore →</span>
                            </div>
                          ))}
                        </div>
                      )}

                      <div
                        className="suggestion-footer"
                        onClick={handleHeroSearchSubmit}
                      >
                        <span>See all matching doctors for "{heroSearch}" →</span>
                      </div>
                    </>
                  ) : (
                    <div className="no-suggestion-box">
                      <p>❌ No doctors or symptoms found for "<strong>{heroSearch}</strong>"</p>
                      <small>Try searching for popular terms:</small>
                      <div className="quick-tags">
                        {["Cardiologist", "Dermatologist", "Dentist", "Heart", "Skin"].map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            className="quick-tag-chip"
                            onClick={() => handleSelectSuggestion(tag)}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Quick Action Buttons */}
            <div className="hero-buttons">
              <Link to="/appointment" className="primary-btn">
                📅 Book Appointment
              </Link>

              <Link to="/doctors" className="secondary-btn">
                👨‍⚕️ Meet Specialists
              </Link>

              <Link to="/dashboard" className="glass-btn">
                📊 Patient Dashboard
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="hero-trust-bar">
              <div className="trust-item">
                <span className="trust-icon">⭐</span>
                <div>
                  <strong>4.9 / 5.0</strong>
                  <small>15,000+ Verified Reviews</small>
                </div>
              </div>
              <div className="trust-divider"></div>
              <div className="trust-item">
                <span className="trust-icon">🛡️</span>
                <div>
                  <strong>100% Verified</strong>
                  <small>Licensed Doctors & Clinics</small>
                </div>
              </div>
              <div className="trust-divider"></div>
              <div className="trust-item">
                <span className="trust-icon">⚡</span>
                <div>
                  <strong>Instant Slots</strong>
                  <small>Same-Day Consultations</small>
                </div>
              </div>
            </div>
          </div>

          {/* HERO RIGHT WIDGET: QUICK CARE HUB */}
          <div className="hero-widget-card">
            <div className="widget-header">
              <div className="widget-status">
                <span className="status-dot"></span>
                <span>Doctors Available Online Now</span>
              </div>
              <span className="widget-badge">Express Care</span>
            </div>

            <h3 className="widget-title">Quick Appointment Hub</h3>
            <p className="widget-subtitle">
              Choose a specialist below for priority same-day scheduling.
            </p>

            <div className="widget-doctor-list">
              <div className="widget-doc-item">
                <div className="widget-avatar">👨‍⚕️</div>
                <div className="widget-doc-info">
                  <strong>Dr. Tanishq Kamboj</strong>
                  <span>Senior Cardiologist • 12 yrs exp</span>
                </div>
                <Link
                  to="/appointment?doctor=Dr.%20Tanishq%20Kamboj"
                  className="widget-book-btn"
                >
                  Book Slot
                </Link>
              </div>

              <div className="widget-doc-item">
                <div className="widget-avatar">👩‍⚕️</div>
                <div className="widget-doc-info">
                  <strong>Dr. Shorya Singla</strong>
                  <span>Dermatologist & Skin Care</span>
                </div>
                <Link
                  to="/appointment?doctor=Dr.%20Shorya%20Singla"
                  className="widget-book-btn"
                >
                  Book Slot
                </Link>
              </div>

              <div className="widget-doc-item">
                <div className="widget-avatar">👨‍⚕️</div>
                <div className="widget-doc-info">
                  <strong>Dr. Gurarpan Singh</strong>
                  <span>Dental Surgeon & Orthodontist</span>
                </div>
                <Link
                  to="/appointment?doctor=Dr.%20Gurarpan%20Singh"
                  className="widget-book-btn"
                >
                  Book Slot
                </Link>
              </div>
            </div>

            {/* Emergency Hotline Banner */}
            <div className="widget-emergency-banner">
              <span className="emergency-icon">🚨</span>
              <div>
                <strong>Need Immediate Assistance?</strong>
                <p>Call 24/7 Medical Helpline: 1800-200-MED</p>
              </div>
            </div>

            <div className="widget-footer-actions">
              <Link to="/dashboard" className="widget-dash-link">
                <span>View Patient Portal</span>
                {appointments.length > 0 && (
                  <span className="widget-count-badge">
                    {appointments.length} active
                  </span>
                )}
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SPECIALITIES BAR */}
      <section className="specialities-section">
        <div className="section-container">
          <div className="section-heading">
            <p className="sub-tag">DEPARTMENTS & SPECIALITIES</p>
            <h2>Consult Top Specialists Across 15+ Fields</h2>
            <span>
              Connect with leading practitioners tailored to your personal medical needs.
            </span>
          </div>

          <div className="specialities-grid">
            {SPECIALITIES.map((spec) => (
              <Link to={spec.link} key={spec.name} className="speciality-card">
                <span className="speciality-icon">{spec.icon}</span>
                <h4>{spec.name}</h4>
                <p>{spec.count}</p>
                <span className="speciality-arrow">Consult Now →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES */}
      <section className="services-section">
        <div className="section-container">
          <div className="section-heading">
            <p className="sub-tag">COMPREHENSIVE DIGITAL HEALTHCARE</p>
            <h2>Healthcare Services Built For Modern Life</h2>
            <span>
              Everything you need for preventative care, medical visits, and daily wellness.
            </span>
          </div>

          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon-box blue-glow">+</div>
              <h3>Specialist Doctors Directory</h3>
              <p>
                Search verified practitioners by speciality, rating, experience, and consultation fees.
                Preview bios and book appointments directly.
              </p>
              <Link to="/doctors" className="service-link">
                Explore Doctors Directory →
              </Link>
            </div>

            <div className="service-card">
              <div className="service-icon-box green-glow">📅</div>
              <h3>Instant Appointment Booking</h3>
              <p>
                Select your preferred doctor, pick an available calendar slot, and receive
                immediate confirmation recorded into your dashboard.
              </p>
              <Link to="/appointment" className="service-link">
                Schedule a Visit →
              </Link>
            </div>

            <div className="service-card">
              <div className="service-icon-box gold-glow">🛡️</div>
              <h3>Patient Profile & Records</h3>
              <p>
                Create your verified health profile with emergency contact info,
                blood group, and secure localStorage-backed record storage.
              </p>
              <Link to="/register" className="service-link">
                Register Free Profile →
              </Link>
            </div>

            <div className="service-card">
              <div className="service-icon-box cyan-glow">📊</div>
              <h3>Patient Health Dashboard</h3>
              <p>
                Your private medical portal. View active visits, reschedule appointments,
                manage records, and cancel visits with real-time state updates.
              </p>
              <Link to="/dashboard" className="service-link">
                Open Patient Portal →
              </Link>
            </div>

            <div className="service-card">
              <div className="service-icon-box purple-glow">♥</div>
              <h3>Daily Nutrition & Wellness</h3>
              <p>
                Track your daily hydration goal, build healthy morning routines with checklist streaks,
                and read certified nutritional guidance.
              </p>
              <Link to="/nutrition" className="service-link">
                Track Daily Wellness →
              </Link>
            </div>

            <div className="service-card">
              <div className="service-icon-box teal-glow">🩺</div>
              <h3>24/7 Care & Medical Support</h3>
              <p>
                Get immediate access to verified doctors for medical advice,
                routine checkups, and healthcare guidance around the clock.
              </p>
              <Link to="/appointment" className="service-link">
                Schedule Immediate Visit →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. KEY METRICS STATS BANNER */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-item">
            <span className="stat-number">50,000+</span>
            <span className="stat-text">Patients Cared For</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">200+</span>
            <span className="stat-text">Verified Medical Doctors</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">99.4%</span>
            <span className="stat-text">Patient Satisfaction</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">&lt; 15 min</span>
            <span className="stat-text">Average Booking Time</span>
          </div>
        </div>
      </section>

      {/* 5. PATIENT TESTIMONIALS */}
      <section className="testimonials-section">
        <div className="section-container">
          <div className="section-heading">
            <p className="sub-tag">REAL PATIENT EXPERIENCES</p>
            <h2>Trusted By Thousands of Families</h2>
            <span>Read how MedConnect has transformed everyday healthcare journeys.</span>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p className="testimonial-quote">
                "Booking an appointment with Dr. Tanishq was seamless. I scheduled it in 2 minutes,
                got instant confirmation, and the consultation was thorough. MedConnect is a lifesaver!"
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">AM</div>
                <div>
                  <strong>Aarav Mehta</strong>
                  <small>Cardiology Patient • Delhi</small>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p className="testimonial-quote">
                "Finding a specialist and tracking my daily hydration and wellness habits here
                has been great. Booking an appointment takes less than a minute!"
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">PS</div>
                <div>
                  <strong>Pooja Sharma</strong>
                  <small>Wellness User • Mumbai</small>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p className="testimonial-quote">
                "Being able to reschedule my appointment from the dashboard without waiting on long phone
                calls makes healthcare finally feel like 2026. The UI is clean and super fast."
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">RK</div>
                <div>
                  <strong>Rohan Kapoor</strong>
                  <small>Routine Checkup • Bengaluru</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BOTTOM CALL TO ACTION BANNER */}
      <section className="cta-banner-section">
        <div className="cta-banner-box">
          <h2>Ready To Take Charge Of Your Health?</h2>
          <p>
            Join MedConnect today to discover trusted doctors, schedule appointments,
            and monitor your daily wellness in one unified portal.
          </p>
          <div className="cta-buttons">
            <Link to="/register" className="primary-btn btn-large">
              Create Free Account →
            </Link>
            <Link to="/appointment" className="secondary-btn btn-large">
              Book Doctor Visit
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
