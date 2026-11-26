import { useLocation, useNavigate } from "react-router-dom";
import "../styles/interview.css";

export default function InterviewResult() {

  const { state } = useLocation();
  const navigate = useNavigate();

  const result = state?.result;

  const domain = state?.domain || "";
  const questionCount = state?.questionCount || 10;

  if (!result) {

    return (
      <div className="quiz-page">

        <div className="quiz-card">

          <h2>No result found</h2>

          <button
            className="retry-btn"
            onClick={() => navigate("/interview")}
          >
            Back to Setup
          </button>

        </div>
      </div>
    );
  }

  // ---------------- PERCENTAGE ----------------
  const percentage = result.total
    ? ((result.score / result.total) * 100).toFixed(1)
    : 0;

  // ---------------- PERFORMANCE ----------------
  let performance = "Needs Improvement";

  if (percentage >= 80) {
    performance = "Excellent";
  }

  else if (percentage >= 60) {
    performance = "Good";
  }

  else if (percentage >= 40) {
    performance = "Average";
  }

  return (

    <div className="quiz-page">

      <div className="quiz-card">

        <h1 className="interview-title">
          Interview Result
        </h1>

        {/* ---------------- META ---------------- */}
        <p className="result-meta">
          {domain} - {questionCount} Questions
        </p>

        {/* ---------------- SUMMARY ---------------- */}
        <div className="result-summary">

          <div className="percentage-circle">
            {percentage}%
          </div>

          <div className="summary-text">

            <h2>{performance}</h2>

            <p>
              Score: <b>{result.score}</b> / {result.total}
            </p>

          </div>
        </div>

        {/* ---------------- FEEDBACK ---------------- */}
        <div className="feedback-box">

          <h3>AI Feedback</h3>

          <p>
            {result.feedback_summary || "Good performance overall!"}
          </p>

        </div>

        {/* ---------------- STRENGTHS ---------------- */}
        {result.strengths && result.strengths.length > 0 && (

          <div className="strength-box">

            <h3>Strengths</h3>

            <ul>
              {result.strengths.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>

          </div>
        )}

        {/* ---------------- WEAKNESSES ---------------- */}
        {result.weaknesses && result.weaknesses.length > 0 && (

          <div className="weakness-box">

            <h3>Areas to Improve</h3>

            <ul>
              {result.weaknesses.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>

          </div>
        )}

        {/* ---------------- DEFAULT MESSAGE ---------------- */}
        {(!result.strengths?.length &&
          !result.weaknesses?.length) && (

          <div className="feedback-box">

            <p>
              Great job! Keep practicing to maintain consistency.
            </p>

          </div>
        )}

        {/* ---------------- ACTIONS ---------------- */}
        <div className="result-actions">

          <button
            className="retry-btn"
            onClick={() => navigate("/interview")}
          >
            Retry Interview
          </button>

          <button
            className="dashboard-btn"
            onClick={() => navigate("/dashboard")}
          >
            Go to Dashboard
          </button>

        </div>
      </div>
    </div>
  );
}