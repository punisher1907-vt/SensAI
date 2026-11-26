import { useEffect, useState } from "react";
import { startInterview } from "../api/interviewApi";
import { useNavigate } from "react-router-dom";
import "../styles/interview.css";

export default function InterviewSetup() {

  const [selectedDomain, setSelectedDomain] = useState("");
  const [questionCount, setQuestionCount] = useState(10);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // ---------------- LOAD DOMAIN ----------------
  useEffect(() => {

    const domain = localStorage.getItem("selectedDomain");

    if (!domain) {

      setError(
        "No domain selected. Please analyze your resume first to choose a domain."
      );

    } else {

      setSelectedDomain(domain || "");
    }

  }, []);

  // ---------------- START INTERVIEW ----------------
  async function handleStart() {

    try {

      setLoading(true);
      setError("");

      // 🔥 ALWAYS GET FRESH DOMAIN
      const domain = localStorage.getItem("selectedDomain");

      console.log("🚀 Domain from localStorage:", domain);

      if (!domain) {
        setError("Please analyze resume first.");
        return;
      }

      // 🔥 SEND QUESTION COUNT
      const response = await startInterview({
        domain: domain,
        question_count: questionCount
      });

      const { questions } = response;

      if (!questions || questions.length === 0) {
        setError("No questions found.");
        return;
      }

      // 🔥 NAVIGATE TO QUIZ
      navigate("/interview/quiz", {
        state: {
          questions,
          domain,
          questionCount
        },
      });

    } catch (err) {

      console.error(err);
      setError(err.message || "Failed to start interview.");

    } finally {

      setLoading(false);
    }
  }

  return (
    <div className="interview-page">

      <div className="interview-card">

        <h1 className="interview-title">
          Interview Preparation
        </h1>

        <p className="interview-subtitle">
          Practice interview questions based on your selected career domain.
        </p>

        {error && (
          <p className="error-text">
            {error}
          </p>
        )}

        <div className="interview-form">

          {/* ---------------- DOMAIN ---------------- */}
          <div className="form-group">

            <label>Selected Domain</label>

            <input
              type="text"
              value={selectedDomain || "No domain selected"}
              disabled
            />

          </div>

          {/* ---------------- QUESTION COUNT ---------------- */}
          <div className="form-group">

            <label>Number of Questions</label>

            <select
              value={questionCount}
              onChange={(e) =>
                setQuestionCount(Number(e.target.value))
              }
            >
              <option value={10}>10 Questions</option>
              <option value={20}>20 Questions</option>
              <option value={30}>30 Questions</option>
            </select>

          </div>

          {/* ---------------- START BUTTON ---------------- */}
          <button
            className="start-btn"
            onClick={handleStart}
            disabled={loading || !selectedDomain}
          >
            {loading ? "Starting..." : "Start Interview"}
          </button>

        </div>
      </div>
    </div>
  );
}