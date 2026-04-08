import { useState } from "react";
import "./Results.css";

function Results({ results, userResponses  }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showResponses, setShowResponses] = useState(false);

  if (!results || results.length === 0) {
    return <p>No results available.</p>;
  }

  const role = results[currentIndex];
  // Prepare data for bar chart
  let trendData = [];

  if (role.hiring_trend && role.hiring_trend.weekly_counts) {
    trendData = Object.entries(role.hiring_trend.weekly_counts)
      .map(([week, count]) => ({
        week: week.match(/\d+/)[0], // extract week number
        jobs: count
      }))
      .sort((a, b) => a.week - b.week); // sort week 7 → 8 → 9 → 10
  }

  const goNext = () => {
    if (currentIndex < results.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const hasSkillGaps = Object.keys(role.skill_gaps).length > 0;

  /* Convert similarity score to percentage (safe assumption) */
  const similarityPercent = Math.round(role.similarity_score * 100);

  return (
    <div className="results-container">
      <h2>Recommended Career Paths</h2>

      <button
        className="response-button"
        onClick={() => setShowResponses(true)}
      >
        🧾 My Responses
      </button>

      <div className="carousel-container">
        {/* LEFT ARROW */}
        <button
          className="nav-button"
          onClick={goPrev}
          disabled={currentIndex === 0}
        >
          ◀
        </button>

        {/* ROLE CARD */}
        <div className={`role-card rank-${currentIndex + 1}`}>
          <h3>{role.role}</h3>

          {/* Similarity Score */}
          <p>
            <strong>Similarity Score:</strong> {similarityPercent}%
          </p>

          {/* 🔹 Similarity Graph */}
          <div className="similarity-bar-wrapper">
            <div className="similarity-bar">
              <div
                className="similarity-fill"
                style={{ width: `${similarityPercent}%` }}
              ></div>
            </div>
          </div>

          

          {/* Skills Section - FULL WIDTH */}
          <div className="skills-section">

            <h4>🧠 Skills to Strengthen</h4>

            {hasSkillGaps ? (
              <div className="skills-container">
                {Object.entries(role.skill_gaps).map(([skill]) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p className="good-fit">
                You are a good fit for this role. You may explore the courses below
                to further strengthen your expertise.
              </p>
            )}

          </div>


          {/* Learning Section */}
          <div className="learning-section">

            {/* Recommended Courses */}
            <div className="info-card">
              <h4>🎓 Learning Resources</h4>

              <div className="course-list">
                {role.recommended_courses.map((c, i) => (
                  <div key={i} className="course-item">
                    <a href={c.link} target="_blank" rel="noopener noreferrer">
                      {c.course_name}
                    </a>
                    <span className="platform">{c.platform}</span>
                  </div>
                ))}
              </div>
            </div>


            {/* Certifications */}
            {role.recommended_certifications &&
              role.recommended_certifications.length > 0 && (
                <div className="info-card">

                  <h4>📜 Certification Pathways</h4>

                  <div className="course-list">
                    {role.recommended_certifications.map((c, i) => (
                      <div key={i} className="course-item">
                        <a href={c.link} target="_blank" rel="noopener noreferrer">
                          {c.course_name}
                        </a>
                        <span className="platform">{c.platform}</span>
                      </div>
                    ))}
                  </div>

                </div>
              )}

          </div>

          {role.recommended_jobs &&
          role.recommended_jobs.length > 0 && (
            <>
              <h4>Relevant Job Opportunities for the Recommended Role</h4>

              <div className="job-cards-container">
                {role.recommended_jobs.map((job, i) => {

                  // Split location into city & state
                  const locationParts = job.location
                    ? job.location.split(",")
                    : [];

                  const city = locationParts[0]?.trim() || "N/A";
                  const state = locationParts[1]?.trim() || "N/A";

                  return (
                    <div key={i} className="job-card">
                      <h5 className="job-title">{job.title}</h5>

                      <p className="job-company">
                        <strong>Organization:</strong> {job.company || "N/A"}
                      </p>

                      <p className="job-location">
                        <strong>City:</strong> {city}
                      </p>

                      <p className="job-location">
                        <strong>State:</strong> {state}
                      </p>

                      <a
                        href={job.redirect_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="apply-button"
                      >
                        View Job
                      </a>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {role.hiring_trend && (
            <div className="trend-card">

              <h4 className="trend-title">
                Hiring Trend Analysis (Last 4 Weeks)

                <span className="chart-info">
                  ⓘ

                  <span className="chart-tooltip">

                    <div className="tooltip-header">
                      About this chart
                    </div>

                    <div className="tooltip-content">
                      <p><strong>X-axis:</strong> ISO week numbers representing the last four weeks.</p>

                      <p><strong>Y-axis:</strong> Number of job openings collected for this role each week.</p>

                      
                    </div>

                  </span>
                </span>

              </h4>

              <div className="trend-chart">
                {trendData.map((item) => (
                  <div key={item.week} className="trend-bar-container">

                    <span className="trend-count">{item.jobs}</span>

                    <div
                      className="trend-bar"
                      style={{ height: `${item.jobs * 5}px` }}
                    ></div>

                    <span className="trend-week">W{item.week}</span>

                  </div>
                ))}
              </div>

              <p className="trend-demand">
                <strong>Market Demand:</strong> {role.hiring_trend.trend}
              </p>

            </div>
          )}

        </div>

        {/* RIGHT ARROW */}
        <button
          className="nav-button"
          onClick={goNext}
          disabled={currentIndex === results.length - 1}
        >
          ▶
        </button>
      </div>

      <p className="carousel-indicator">
        Role {currentIndex + 1} of {results.length}
      </p>
      {showResponses && userResponses && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3 className="modal-title">Your Submitted Responses</h3>

            <p className="modal-subtext">
              These responses were used to generate your personalized career recommendations.
            </p>

            {/* Technical Skills Section */}
            <h4 className="section-heading">Technical Skills</h4>
            <div className="response-list">
              {Object.entries(userResponses)
                .filter(([key]) =>
                  [
                    "Database Fundamentals",
                    "Computer Architecture",
                    "Distributed Computing Systems",
                    "Cyber Security",
                    "Networking",
                    "Software Development",
                    "Programming Skills",
                    "Project Management",
                    "Computer Forensics Fundamentals",
                    "Technical Communication",
                    "AI ML",
                    "Software Engineering",
                    "Business Analysis",
                    "Communication skills",
                    "Data Science",
                    "Troubleshooting skills",
                    "Graphics Designing"
                  ].includes(key)
                )
                .map(([key, value]) => (
                  <p key={key}>
                    <strong>{key}:</strong> {value}
                  </p>
                ))}
            </div>

            {/* Personality Traits Section */}
            <h4 className="section-heading personality-section">
              Personality Traits
            </h4>

            <div className="response-list">
              {Object.entries(userResponses)
                .filter(([key]) =>
                  [
                    "Openness",
                    "Conscientousness",
                    "Extraversion",
                    "Agreeableness",
                    "Emotional_Range",
                    "Conversation",
                    "Openness to Change",
                    "Hedonism",
                    "Self-enhancement",
                    "Self-transcendence"
                  ].includes(key)
                )
                .map(([key, value]) => (
                  <p key={key}>
                    <strong>{key}:</strong> {value}
                  </p>
                ))}
            </div>

            <button
              onClick={() => setShowResponses(false)}
              style={{
                marginTop: "15px",
                padding: "8px 14px",
                borderRadius: "6px",
                border: "none",
                background: "#1e40af",
                color: "white",
                cursor: "pointer"
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Results;