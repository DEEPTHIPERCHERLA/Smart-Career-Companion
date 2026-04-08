import "./LandingPage.css";

function LandingPage({ onStart }) {
  return (
    <div className="landing-container">
      {/* Top title */}
      <h1 className="landing-title">Smart Career Companion</h1>

      {/* Content section */}
      <div className="landing-content">
        <p className="landing-description">
          Find the career path that truly matches your skills and personality.
          Smart Career Companion helps you explore suitable career options and
          recommends learning resources and job recommendations to support your growth.
        </p>

        <p className="landing-question">
          Take a short assessment to get started.
        </p>

        <button className="start-button" onClick={onStart}>
          Take Assessment
        </button>
      </div>
    </div>
  );
}

export default LandingPage;