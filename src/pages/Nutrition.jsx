import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/common/Button";
import { Modal } from "../components/common/Modal";

// Certified Nutrition Principles
const NUTRITION_GUIDES = [
  {
    id: "diet-1",
    icon: "🥗",
    title: "Balanced Plate Rule",
    category: "Portion Control",
    summary: "Aim for 50% non-starchy vegetables, 25% lean proteins, and 25% complex whole grains.",
    details: "The balanced plate model simplifies everyday portion control. Fill half your plate with colorful vegetables like spinach, bell peppers, and broccoli; a quarter with lean protein (eggs, tofu, lentils, chicken); and a quarter with fiber-rich carbs like brown rice or quinoa."
  },
  {
    id: "diet-2",
    icon: "💧",
    title: "Clinical Hydration",
    category: "Metabolism",
    summary: "Maintaining 2.5 to 3 liters of daily fluid intake optimizes digestion and cellular repair.",
    details: "Proper hydration sustains joint lubrication, regulates body temperature, delivers nutrients to cells, and keeps vital organs functioning properly. Drinking water 30 minutes before meals also aids satiety."
  },
  {
    id: "diet-3",
    icon: "🥑",
    title: "Healthy Fats & Omegas",
    category: "Cardiovascular",
    summary: "Incorporate unsaturated fats like extra virgin olive oil, nuts, avocados, and omega-3s.",
    details: "Monounsaturated and polyunsaturated fats help reduce harmful LDL cholesterol levels and provide essential fatty acids that the body cannot manufacture on its own, supporting heart and brain longevity."
  },
  {
    id: "diet-4",
    icon: "🍎",
    title: "Whole Foods Over Processed",
    category: "Gut Health",
    summary: "Prioritize natural dietary fiber and colorful antioxidants over refined sugars.",
    details: "Whole fruits, vegetables, and legumes feed beneficial gut bacteria. Diets rich in natural polyphenols and prebiotic fibers have been clinically proven to strengthen immune resilience."
  }
];

export function Nutrition() {
  // 1. Water Tracker State
  const [glasses, setGlasses] = useState(3);
  const dailyGoal = 8;
  const waterProgress = Math.min(Math.round((glasses / dailyGoal) * 100), 100);

  // 2. Daily Habits Checklist State
  const initialHabits = [
    { id: "h1", text: "Eat a protein-rich breakfast", done: true },
    { id: "h2", text: "Drink at least 2 glasses of water before noon", done: true },
    { id: "h3", text: "Include fresh raw salad with lunch", done: false },
    { id: "h4", text: "Take a 20-min brisk walk or workout", done: false },
    { id: "h5", text: "Avoid refined sugary drinks & late-night snacks", done: false }
  ];
  const [habits, setHabits] = useState(initialHabits);

  const completedHabitsCount = habits.filter((h) => h.done).length;
  const habitsPercentage = Math.round((completedHabitsCount / habits.length) * 100);

  const toggleHabit = (id) => {
    setHabits((prev) =>
      prev.map((h) => (h.id === id ? { ...h, done: !h.done } : h))
    );
  };

  const resetHabits = () => {
    setHabits((prev) => prev.map((h) => ({ ...h, done: false })));
  };

  // 3. BMI Interactive Calculator State
  const [height, setHeight] = useState(172); // cm
  const [weight, setWeight] = useState(68); // kg
  const [bmiResult, setBmiResult] = useState(null);

  const calculateBMI = (e) => {
    e.preventDefault();
    if (height > 0 && weight > 0) {
      const heightInMeters = height / 100;
      const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);

      let status = "Normal Weight";
      let colorClass = "bmi-normal";
      let tip = "Great job! Keep maintaining your current balanced diet and exercise routine.";

      if (bmi < 18.5) {
        status = "Underweight";
        colorClass = "bmi-under";
        tip = "Focus on nutrient-dense calorie sources like nuts, avocados, whole grains, and protein shakes.";
      } else if (bmi >= 25 && bmi < 29.9) {
        status = "Overweight";
        colorClass = "bmi-over";
        tip = "Incorporate moderate calorie deficit, regular cardio, and increase daily vegetable portion size.";
      } else if (bmi >= 30) {
        status = "Obese";
        colorClass = "bmi-obese";
        tip = "We advise consulting our clinical dietitians and cardiologists for a personalized medical plan.";
      }

      setBmiResult({ score: bmi, status, colorClass, tip });
    }
  };

  // 4. Modal for Guide Details
  const [activeGuide, setActiveGuide] = useState(null);

  return (
    <div className="nutrition-page-wrapper">
      {/* 1. HERO BANNER */}
      <section className="nutrition-hero">
        <div className="section-container">
          <div className="nutrition-hero-content">
            <span className="nutrition-tag">🌱 CLINICAL NUTRITION & WELLNESS</span>
            <h1 className="nutrition-hero-title">
              Fuel Your Body. <br />
              <span className="hero-gradient">Elevate Your Life.</span>
            </h1>
            <p className="nutrition-hero-desc">
              Discover science-backed nutritional guidance, track your daily hydration and wellness
              routines in real time, and calculate your personalized Body Mass Index (BMI).
            </p>
          </div>
        </div>
      </section>

      {/* 2. DUAL INTERACTIVE TRACKERS (Water Intake + Habits Checklist) */}
      <section className="trackers-section">
        <div className="section-container">
          <div className="trackers-grid">
            {/* CARD 1: WATER INTAKE TRACKER */}
            <div className="tracker-card water-tracker-card">
              <div className="tracker-header">
                <div>
                  <span className="tracker-badge water-badge">Daily Hydration</span>
                  <h3>Water Intake Tracker</h3>
                </div>
                <span className="tracker-icon-lg">💧</span>
              </div>

              <p className="tracker-desc">
                Optimal target: <strong>8 glasses (2.0 Liters)</strong> daily.
              </p>

              {/* Big Count Display */}
              <div className="water-display-box">
                <div className="water-count-large">
                  <span>{glasses}</span>
                  <small>/ {dailyGoal} Glasses</small>
                </div>
                <span className="water-ml-equiv">
                  Approx. <strong>{glasses * 250} ml</strong> consumed
                </span>
              </div>

              {/* Visual Cups Display */}
              <div className="glasses-icons-row" aria-label="Glasses of water consumed">
                {Array.from({ length: dailyGoal }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`cup-btn ${i < glasses ? "filled" : "empty"}`}
                    onClick={() => setGlasses(i + 1)}
                    title={`Glass ${i + 1}`}
                  >
                    🥤
                  </button>
                ))}
              </div>

              {/* Progress Bar */}
              <div className="progress-bar-container">
                <div
                  className="progress-bar-fill water-fill"
                  style={{ width: `${waterProgress}%` }}
                ></div>
              </div>

              <div className="progress-footer">
                <span>{waterProgress}% of daily goal</span>
                {glasses >= dailyGoal ? (
                  <strong className="status-success">🎉 Daily Goal Met!</strong>
                ) : (
                  <span className="status-pending">
                    {dailyGoal - glasses} glasses remaining
                  </span>
                )}
              </div>

              {/* Action Buttons */}
              <div className="tracker-action-buttons">
                <button
                  type="button"
                  className="tracker-btn secondary"
                  onClick={() => setGlasses((prev) => Math.max(0, prev - 1))}
                  disabled={glasses === 0}
                >
                  − Remove 250ml
                </button>
                <button
                  type="button"
                  className="tracker-btn primary"
                  onClick={() => setGlasses((prev) => Math.min(dailyGoal, prev + 1))}
                  disabled={glasses >= dailyGoal}
                >
                  + Add 1 Glass (250ml)
                </button>
              </div>
            </div>

            {/* CARD 2: DAILY HEALTHY HABITS CHECKLIST */}
            <div className="tracker-card habits-tracker-card">
              <div className="tracker-header">
                <div>
                  <span className="tracker-badge habits-badge">Daily Routine</span>
                  <h3>Healthy Habits Streak</h3>
                </div>
                <span className="tracker-icon-lg">🎯</span>
              </div>

              <p className="tracker-desc">
                Consistent small actions create lifelong wellness resilience.
              </p>

              {/* Progress Bar */}
              <div className="habits-progress-meta">
                <span>
                  Completed: <strong>{completedHabitsCount} of {habits.length}</strong>
                </span>
                <strong className="habits-pct-label">{habitsPercentage}%</strong>
              </div>

              <div className="progress-bar-container">
                <div
                  className="progress-bar-fill habits-fill"
                  style={{ width: `${habitsPercentage}%` }}
                ></div>
              </div>

              {/* Habits Checkbox List */}
              <div className="habits-list">
                {habits.map((habit) => (
                  <label
                    key={habit.id}
                    className={`habit-row ${habit.done ? "habit-checked" : ""}`}
                  >
                    <input
                      type="checkbox"
                      checked={habit.done}
                      onChange={() => toggleHabit(habit.id)}
                    />
                    <span className="habit-text">{habit.text}</span>
                    <span className="habit-check-icon">{habit.done ? "✓" : "○"}</span>
                  </label>
                ))}
              </div>

              {completedHabitsCount === habits.length && (
                <div className="habits-congrats-banner">
                  🌟 Outstanding! You completed all daily wellness habits today!
                </div>
              )}

              <div className="tracker-action-buttons" style={{ marginTop: "16px" }}>
                <button
                  type="button"
                  className="tracker-btn secondary"
                  onClick={resetHabits}
                  disabled={completedHabitsCount === 0}
                >
                  Reset Daily Habits
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE BMI CALCULATOR WIDGET */}
      <section className="bmi-section">
        <div className="section-container">
          <div className="bmi-card-wrapper">
            <div className="bmi-intro">
              <span className="tracker-badge gold-badge">Clinical Assessment</span>
              <h2>Interactive BMI Calculator</h2>
              <p>
                Calculate your Body Mass Index (BMI) to understand your healthy weight range
                and receive customized nutritional guidance.
              </p>

              <form onSubmit={calculateBMI} className="bmi-form">
                <div className="bmi-inputs-row">
                  <div className="bmi-input-group">
                    <label htmlFor="heightInput">Height (in cm):</label>
                    <div className="input-with-unit">
                      <input
                        id="heightInput"
                        type="number"
                        min="100"
                        max="240"
                        value={height}
                        onChange={(e) => setHeight(Number(e.target.value))}
                        required
                      />
                      <span className="unit-label">cm</span>
                    </div>
                  </div>

                  <div className="bmi-input-group">
                    <label htmlFor="weightInput">Weight (in kg):</label>
                    <div className="input-with-unit">
                      <input
                        id="weightInput"
                        type="number"
                        min="30"
                        max="220"
                        value={weight}
                        onChange={(e) => setWeight(Number(e.target.value))}
                        required
                      />
                      <span className="unit-label">kg</span>
                    </div>
                  </div>
                </div>

                <button type="submit" className="primary-btn bmi-calc-btn">
                  ⚡ Calculate Body Mass Index
                </button>
              </form>
            </div>

            {/* BMI Result Display */}
            <div className="bmi-result-panel">
              {bmiResult ? (
                <div className="bmi-output-box">
                  <span className="bmi-label-top">Your Calculated BMI</span>
                  <div className="bmi-score-number">{bmiResult.score}</div>
                  <span className={`bmi-status-pill ${bmiResult.colorClass}`}>
                    {bmiResult.status}
                  </span>
                  <p className="bmi-tip-text">{bmiResult.tip}</p>

                  <div className="bmi-ranges-reference">
                    <small>Underweight: &lt;18.5</small>
                    <small>Normal: 18.5 – 24.9</small>
                    <small>Overweight: 25 – 29.9</small>
                    <small>Obese: ≥30</small>
                  </div>
                </div>
              ) : (
                <div className="bmi-placeholder-box">
                  <span className="bmi-scale-icon">⚖️</span>
                  <h4>Check Your Healthy Weight</h4>
                  <p>
                    Enter your height and weight on the left and click Calculate to view
                    your clinical category.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CLINICAL NUTRITION GUIDELINES */}
      <section className="nutrition-guides-section">
        <div className="section-container">
          <div className="section-heading">
            <p className="sub-tag">EVIDENCE-BASED NUTRITION</p>
            <h2>Foundations of Healthy Living</h2>
            <span>Scientifically validated nutritional pillars curated by certified dietitians.</span>
          </div>

          <div className="guides-grid">
            {NUTRITION_GUIDES.map((guide) => (
              <div key={guide.id} className="guide-card">
                <div className="guide-icon-box">{guide.icon}</div>
                <span className="guide-category">{guide.category}</span>
                <h3>{guide.title}</h3>
                <p>{guide.summary}</p>
                <button
                  type="button"
                  className="guide-read-more"
                  onClick={() => setActiveGuide(guide)}
                >
                  Clinical Insights →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. EXPERT CONSULTATION CTA */}
      <section className="nutrition-cta-section">
        <div className="section-container">
          <div className="nutrition-cta-card">
            <div className="cta-text-side">
              <h2>Need a Personalized Diet Plan?</h2>
              <p>
                Consult with our certified clinical dietitians and nutritionists for tailored
                guidance on diabetes management, heart health, weight balance, or sports performance.
              </p>
            </div>
            <div className="cta-btn-side">
              <Link to="/appointment" className="primary-btn btn-large">
                👨‍⚕️ Book Nutritionist Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* GUIDE MODAL DETAILS */}
      {activeGuide && (
        <Modal
          isOpen={Boolean(activeGuide)}
          onClose={() => setActiveGuide(null)}
          title={activeGuide.title}
          footer={
            <Button
              variant="secondary"
              size="md"
              onClick={() => setActiveGuide(null)}
            >
              Close Guide
            </Button>
          }
        >
          <div className="guide-modal-content">
            <div className="guide-modal-header">
              <span className="modal-guide-icon">{activeGuide.icon}</span>
              <div>
                <span className="modal-cat-pill">{activeGuide.category}</span>
                <h4>{activeGuide.title}</h4>
              </div>
            </div>
            <p className="guide-modal-body-text">{activeGuide.details}</p>
            <div className="guide-modal-callout">
              💡 <strong>Dietitian Tip:</strong> Consistent small adjustments to your daily
              grocery list yield 5x more sustainable results than crash dieting.
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default Nutrition;
