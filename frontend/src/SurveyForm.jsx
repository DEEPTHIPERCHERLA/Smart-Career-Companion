import { useState } from "react";
import axios from "axios";
import "./SurveyForm.css";

/* ---------- Technical Skills (UI label ≠ backend key) ---------- */
const SKILL_FEATURES = [
  { key: "Database Fundamentals", label: "Database Fundamentals" },
  { key: "Computer Architecture", label: "Computer Architecture" },
  { key: "Distributed Computing Systems", label: "Distributed Computing Systems" },
  { key: "Cyber Security", label: "Cyber Security" },
  { key: "Networking", label: "Computer Networking" },
  { key: "Software Development", label: "Software Development" },
  { key: "Programming Skills", label: "Programming & Problem-Solving Skills" },
  { key: "Project Management", label: "Project Management" },
  { key: "Computer Forensics Fundamentals", label: "Computer Forensics Fundamentals" },
  { key: "Technical Communication", label: "Technical Documentation & Explanation" },
  { key: "AI ML", label: "Artificial Intelligence & Machine Learning" },
  { key: "Software Engineering", label: "Software Engineering" },
  { key: "Business Analysis", label: "Business Analysis" },
  { key: "Communication skills", label: "Professional Communication Skills" },
  { key: "Data Science", label: "Data Science" },
  { key: "Troubleshooting skills", label: "Troubleshooting & Debugging Skills" },
  { key: "Graphics Designing", label: "Graphic Design & Visualization" }
];

/* ---------- Personality Traits with hover meaning ---------- */
const PERSONALITY_FEATURES = [
  {
    key: "Openness",
    label: "Openness",
    description: "Willingness to try new ideas and creative approaches."
  },
  {
    key: "Conscientousness",
    label: "Conscientiousness",
    description: "Level of organization, discipline, and responsibility."
  },
  {
    key: "Extraversion",
    label: "Extraversion",
    description: "Energy gained from social interaction and teamwork."
  },
  {
    key: "Agreeableness",
    label: "Agreeableness",
    description: "Cooperativeness, empathy, and friendliness."
  },
  {
    key: "Emotional_Range",
    label: "Emotional Range",
    description: "Ability to experience and manage different emotions."
  },
  {
    key: "Conversation",
    label: "Conversational Ability",
    description: "Comfort in expressing thoughts during discussions."
  },
  {
    key: "Openness to Change",
    label: "Openness to Change",
    description: "Flexibility and adaptability to new situations."
  },
  {
    key: "Hedonism",
    label: "Hedonism",
    description: "Preference for enjoyment, comfort, and pleasure in life."
  },
  {
    key: "Self-enhancement",
    label: "Self-Enhancement",
    description: "Focus on personal success and recognition."
  },
  {
    key: "Self-transcendence",
    label: "Self-Transcendence",
    description: "Concern for others and contributing to society."
  }
];

function SurveyForm({ setResults, setUserResponses }) {
  /* ---------- Initial state (keys only) ---------- */
  const initialState = {};
  [...SKILL_FEATURES, ...PERSONALITY_FEATURES].forEach(
    f => (initialState[f.key] = 3)
  );

  const [formData, setFormData] = useState(initialState);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
  try {
    setLoading(true);

    const res = await axios.post(
      "http://127.0.0.1:5000/recommend",
      formData
    );

    // 🔥 Save raw user responses (1–5 scale)
    setUserResponses(formData);

    // Save backend results
    setResults(res.data);

  } catch (error) {
    alert("Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
};

  /* ---------- Slider Renderer ---------- */
  const renderSlider = feature => (
    <div key={feature.key} className="slider-group">
      <label className="slider-label">
        {feature.label}
        {feature.description && (
          <span className="info-icon">
            ⓘ
            <span className="tooltip">{feature.description}</span>
          </span>
        )}
      </label>

      <div className="slider-row">
        <input
          type="range"
          min="1"
          max="5"
          value={formData[feature.key]}
          onChange={e =>
            setFormData({
              ...formData,
              [feature.key]: Number(e.target.value)
            })
          }
        />
        <span>{formData[feature.key]}</span>
      </div>
    </div>
  );

  return (
    <div className="survey-container">
      <h2 className="survey-title">Skill & Personality Assessment</h2>

      <p className="survey-helper">
        Rate each skill on a scale of <strong>1 to 5</strong>, where
        <strong> 1 </strong> indicates a low level and
        <strong> 5 </strong> indicates a high level of proficiency.
      </p>

      <div className="assessment-grid">
        {/* Technical Skills */}
        <div className="assessment-card">
          <h3>Technical Skills</h3>
          {SKILL_FEATURES.map(renderSlider)}
        </div>

        {/* Personality Traits */}
        <div className="assessment-card">
          <h3>Personality Traits</h3>
          {PERSONALITY_FEATURES.map(renderSlider)}
        </div>
      </div>

      <div className="submit-container">
        <button onClick={handleSubmit} disabled={loading}>
          {loading ? "Analyzing..." : "Get Career Recommendations"}
        </button>
      </div>
    </div>
  );
}

export default SurveyForm;