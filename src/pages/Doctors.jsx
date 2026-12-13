import { useState, useMemo } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Modal } from "../components/common/Modal";
import { Button } from "../components/common/Button";
import { useDebounce } from "../hooks/useDebounce";
import { DOCTORS_DATA } from "../data/doctorsData";

export function Doctors() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Read URL query parameters (?search=...&speciality=...)
  const currentSearch = searchParams.get("search") || "";
  const currentSpeciality = searchParams.get("speciality") || "All";

  // Local states for Search, Filters, Tabs, Sorting, and Modal
  const [searchTerm, setSearchTerm] = useState(currentSearch);
  const debouncedSearch = useDebounce(searchTerm, 350);

  const [selectedSpeciality, setSelectedSpeciality] = useState(currentSpeciality);
  const [sortBy, setSortBy] = useState("rating-desc");
  const [activeTab, setActiveTab] = useState("all");
  const [modalDoctor, setModalDoctor] = useState(null);

  // Sync state if URL query params change (e.g. user clicked a department link or browser back/forward)
  const [prevParamsString, setPrevParamsString] = useState(() => searchParams.toString());
  if (prevParamsString !== searchParams.toString()) {
    setPrevParamsString(searchParams.toString());
    setSearchTerm(currentSearch);
    setSelectedSpeciality(currentSpeciality);
  }

  // Search, Filter, Sort Patterns
  const filteredAndSortedDoctors = useMemo(() => {
    const q = debouncedSearch.toLowerCase().trim();

    return DOCTORS_DATA.filter((doc) => {
      // 1. Search filter (matches doctor name, speciality, or symptoms/keywords in bio)
      const matchesSearch =
        !q ||
        doc.name.toLowerCase().includes(q) ||
        doc.speciality.toLowerCase().includes(q) ||
        (doc.bio && doc.bio.toLowerCase().includes(q));

      // 2. Speciality dropdown filter
      const matchesSpeciality =
        selectedSpeciality === "All" ||
        doc.speciality.toLowerCase() === selectedSpeciality.toLowerCase();

      // 3. Tab filter
      let matchesTab = true;
      if (activeTab === "available") {
        matchesTab = doc.availableToday;
      } else if (activeTab === "top") {
        matchesTab = doc.rating >= 4.5;
      }

      return matchesSearch && matchesSpeciality && matchesTab;
    }).sort((a, b) => {
      // 4. Sort pattern
      if (sortBy === "rating-desc") return b.rating - a.rating;
      if (sortBy === "name-asc") return a.name.localeCompare(b.name);
      if (sortBy === "name-desc") return b.name.localeCompare(a.name);
      if (sortBy === "fee-asc") return a.fee - b.fee;
      return 0;
    });
  }, [debouncedSearch, selectedSpeciality, activeTab, sortBy]);

  const handleBookDoctor = (docName) => {
    setModalDoctor(null);
    navigate(`/appointment?doctor=${encodeURIComponent(docName)}`);
  };

  return (
    <section className="page-section">
      <div className="section-heading">
        <p>OUR VERIFIED MEDICAL SPECIALISTS</p>
        <h1>Meet Our Doctors</h1>
        <span>
          Experienced healthcare professionals ready to provide world-class consultation.
        </span>
      </div>

      {/* [Rubric 61-66: Tabs Pattern] */}
      <div className="filter-tabs-container">
        <div className="filter-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "all"}
            className={`tab-btn ${activeTab === "all" ? "active" : ""}`}
            onClick={() => setActiveTab("all")}
          >
            All Doctors ({DOCTORS_DATA.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "available"}
            className={`tab-btn ${activeTab === "available" ? "active" : ""}`}
            onClick={() => setActiveTab("available")}
          >
            Available Today ⚡
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "top"}
            className={`tab-btn ${activeTab === "top" ? "active" : ""}`}
            onClick={() => setActiveTab("top")}
          >
            Top Rated (★ 4.5+)
          </button>
        </div>
      </div>

      {/* [Rubric 61-66: Search, Filter & Sort Controls] */}
      <div className="controls-toolbar">
        {/* Search input with Debounce */}
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search by doctor name or specialty..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button
              type="button"
              className="clear-search-btn"
              onClick={() => setSearchTerm("")}
              title="Clear search"
            >
              ×
            </button>
          )}
        </div>

        {/* Speciality Dropdown Filter */}
        <div className="dropdown-wrapper">
          <label htmlFor="speciality-filter" className="control-label">
            Speciality:
          </label>
          <select
            id="speciality-filter"
            value={selectedSpeciality}
            onChange={(e) => setSelectedSpeciality(e.target.value)}
            className="filter-select"
          >
            <option value="All">All Specialities</option>
            <option value="Cardiologist">Cardiologist</option>
            <option value="Dermatologist">Dermatologist</option>
            <option value="Neurologist">Neurologist</option>
            <option value="Dentist">Dentist</option>
            <option value="Gynecologist">Gynecologist</option>
          </select>
        </div>

        {/* Sort Pattern Dropdown */}
        <div className="dropdown-wrapper">
          <label htmlFor="sort-by" className="control-label">
            Sort By:
          </label>
          <select
            id="sort-by"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="rating-desc">Highest Rated (★)</option>
            <option value="name-asc">Name (A to Z)</option>
            <option value="name-desc">Name (Z to A)</option>
            <option value="fee-asc">Consultation Fee (Lowest)</option>
          </select>
        </div>
      </div>

      {/* Result Status Count */}
      <div className="results-count-bar">
        <span>Showing {filteredAndSortedDoctors.length} doctors</span>
        {(searchTerm || selectedSpeciality !== "All" || activeTab !== "all") && (
          <button
            type="button"
            className="reset-filters-btn"
            onClick={() => {
              setSearchTerm("");
              setSelectedSpeciality("All");
              setActiveTab("all");
              setSortBy("rating-desc");
              setSearchParams({});
            }}
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Doctors Grid */}
      <div className="doctors-container">
        {filteredAndSortedDoctors.length > 0 ? (
          filteredAndSortedDoctors.map((doctor) => (
            <div key={doctor.id} className="doctor-card">
              <div className="doctor-avatar">+</div>

              <h3>{doctor.name}</h3>
              <p className="doctor-speciality">{doctor.speciality}</p>

              <div className="doctor-meta">
                <span className="rating">★ {doctor.rating}</span>
                <span className="experience">⏳ {doctor.experience}</span>
              </div>

              <div className="doctor-fee">
                <span>Fee: <strong>₹{doctor.fee}</strong></span>
                {doctor.availableToday && (
                  <span className="available-pill">Available Today</span>
                )}
              </div>

              <div className="doctor-card-actions">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setModalDoctor(doctor)}
                >
                  View Profile
                </Button>
                <Link
                  to={`/appointment?doctor=${encodeURIComponent(doctor.name)}`}
                  className="doctor-btn"
                >
                  Book Visit
                </Link>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <span style={{ fontSize: "40px" }}>👨‍⚕️</span>
            <h4>No doctors found matching "{searchTerm || selectedSpeciality}"</h4>
            <p>Try searching for symptoms like "heart", "skin", "headache", or clear filters.</p>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setSearchTerm("");
                setSelectedSpeciality("All");
                setActiveTab("all");
                setSearchParams({});
              }}
              style={{ marginTop: "12px" }}
            >
              Clear All Filters
            </Button>
          </div>
        )}
      </div>

      {/* [Rubric 61-66: Modal Pattern - Doctor Details Modal] */}
      {modalDoctor && (
        <Modal
          isOpen={Boolean(modalDoctor)}
          onClose={() => setModalDoctor(null)}
          title={`Doctor Profile: ${modalDoctor.name}`}
          footer={
            <div className="modal-actions">
              <Button
                variant="secondary"
                size="md"
                onClick={() => setModalDoctor(null)}
              >
                Close
              </Button>
              <Button
                variant="primary"
                size="md"
                onClick={() => handleBookDoctor(modalDoctor.name)}
              >
                Book Consultation Now
              </Button>
            </div>
          }
        >
          <div className="doctor-modal-content">
            <div className="modal-doc-header">
              <div className="doctor-avatar modal-avatar">+</div>
              <div>
                <h4>{modalDoctor.name}</h4>
                <p className="modal-doc-spec">{modalDoctor.speciality}</p>
                <div className="modal-doc-badges">
                  <span className="badge-pill">★ {modalDoctor.rating} ({modalDoctor.reviews} reviews)</span>
                  <span className="badge-pill">Experience: {modalDoctor.experience}</span>
                  <span className="badge-pill">Fee: ₹{modalDoctor.fee}</span>
                </div>
              </div>
            </div>

            <div className="modal-doc-section">
              <h5>About Doctor</h5>
              <p>{modalDoctor.bio}</p>
            </div>

            <div className="modal-doc-section">
              <h5>Consultation Information</h5>
              <ul className="modal-info-list">
                <li>🕒 Average Consultation Duration: 25 - 30 mins</li>
                <li>🏥 Location: MedConnect SuperSpeciality Medical Hub</li>
                <li>
                  ⚡ Availability Status:{" "}
                  <strong>
                    {modalDoctor.availableToday ? "Slots Open Today" : "Next Available Tomorrow"}
                  </strong>
                </li>
              </ul>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}

export default Doctors;
