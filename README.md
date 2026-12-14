# 🩺 MedConnect — React Healthcare Portal & Appointment System

> **Healthcare Made Simple, Connected & Modern**  
> A single-page application (SPA) built with **React 19**, **Vite**, **React Router 7**, and the **React Context API**.

---

## 🌟 Key Features

1. **Multi-Page Navigation (SPA)**:
   - Client-side routing with `react-router-dom` (Home, Doctors, Book Visit, Dashboard, Nutrition, Register).
   - Dynamic Breadcrumbs reflecting route changes and persistent Navbar with active indicators.

2. **Verified Doctors Directory**:
   - Filter specialists by medical departments (Cardiology, Dermatology, Neurology, Dental, etc.).
   - Live debounced search by doctor name, specialty, or symptoms (e.g. Heart, Skin, Teeth).
   - Doctor profile modal with qualifications, consultation fees, and direct booking trigger.

3. **Intelligent Home Search with Autocomplete**:
   - Live suggestions dropdown for doctors and departments.
   - Smart validation that blocks meaningless/gibberish searches and guides the user with helpful suggestions.

4. **Appointment Booking with Validation**:
   - Controlled form inputs with live validation (letters-only patient name, minimum date check, slot picker).
   - Auto-fills selected doctor when clicked from Doctors Directory.

5. **Patient Dashboard with Full CRUD**:
   - **Create**: Book visits via appointment form.
   - **Read**: View scheduled doctor appointments in interactive cards.
   - **Update**: Reschedule date, time slot, and consultation notes via edit modal.
   - **Delete**: Cancel appointments with confirmation dialog.
   - Persistent browser storage (`localStorage`) so booked visits are not lost on reload.

6. **Daily Nutrition & Wellness Hub**:
   - Interactive Water Intake Tracker with progress bar.
   - Daily healthy habits checklist with streak completion percentage.
   - Interactive BMI (Body Mass Index) Calculator with medical advice.

7. **Patient Registration & Profile**:
   - Multi-field patient registration form with touched field validation and regex error feedback.
   - Global user session state with logout and profile summary.

---

## 🚀 How to Run the Project

### Prerequisites
- Node.js (v18 or higher recommended)
- npm (comes with Node.js)

### Quick Start Commands
```bash
# 1. Open terminal inside the project folder
cd MedConnect2_Completed

# 2. Start the development server
npm run dev

# 3. Open the URL shown in terminal (usually http://localhost:5173) in your browser
```

### Production Build, Lint & Tests
```bash
# Run unit & integration tests
npm test

# Check code quality (0 warnings, 0 errors)
npm run lint

# Build production bundle
npm run build
```

---

## 📁 Project Directory Structure

```text
MedConnect2_Completed/
├── 📂 public/
├── 📂 src/
│   ├── 📂 assets/
│   │   └── logo.png              # MedConnect brand logo
│   │
│   ├── 📂 components/
│   │   ├── 📂 common/
│   │   │   ├── Button.jsx        # Reusable button with variants (primary, secondary, danger)
│   │   │   ├── InputField.jsx    # Controlled input with validation error display
│   │   │   ├── SelectField.jsx   # Custom dropdown select component
│   │   │   ├── Modal.jsx         # Accessible modal dialog with backdrop & ESC listener
│   │   │   └── ToastContainer.jsx# Animated notification alerts stack
│   │   └── 📂 layout/
│   │       ├── Navbar.jsx        # Top responsive navigation bar with active badges
│   │       ├── Breadcrumbs.jsx   # Dynamic route path trail
│   │       └── Footer.jsx        # Footer with emergency hotline & quick links
│   │
│   ├── 📂 context/
│   │   ├── AppContextInstance.js # React createContext instance
│   │   ├── AppContext.jsx        # Global state (Appointments CRUD, User, Toasts)
│   │   └── useApp.js             # Custom hook for easy Context consumption
│   │
│   ├── 📂 data/
│   │   └── doctorsData.js        # Shared verified doctors catalog
│   │
│   ├── 📂 hooks/
│   │   └── useDebounce.js        # Custom hook for search input debouncing
│   │
│   ├── 📂 test/
│   │   ├── setupTests.js         # Vitest + Testing Library setup
│   │   ├── components.test.jsx   # Unit/UI tests for common components & hooks
│   │   └── appWorkflows.test.jsx # Integration tests for Doctors, Booking & Dashboard
│   │
│   ├── 📂 pages/
│   │   ├── Home.jsx              # Landing page with hero, search, specialities & services
│   │   ├── Doctors.jsx           # Doctor directory with department filters & modal
│   │   ├── Appointment.jsx       # Appointment booking form with validation
│   │   ├── Dashboard.jsx         # Patient portal with Appointments CRUD (Create/Read/Update/Delete)
│   │   ├── Nutrition.jsx         # Water intake tracker, daily habits & BMI calculator
│   │   ├── Register.jsx          # Patient registration form with blur validation
│   │   └── NotFound.jsx          # 404 fallback page
│   │
│   ├── App.jsx                   # Central routing layout wrapped in AppProvider
│   ├── App.css                   # Responsive dark-cyan glassmorphism styling
│   ├── index.css                 # Base resets and fonts
│   └── main.jsx                  # Vite React 19 entry point
│
├── package.json
└── README.md
```
