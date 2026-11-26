import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { submitInterview } from "../api/interviewApi";
import "../styles/interview.css";

export default function InterviewQuiz() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const questions = state?.questions || [];
  const domain = state?.domain || "";
  const questionCount = state?.questionCount || 10;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🚨 Safety check
  if (!questions.length) {
    return (
      <div className="quiz-page">
        <div className="quiz-card">
          <h2>No questions found</h2>
          <button onClick={() => navigate("/interview")}>
            Back to Setup
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];

  // ================= SELECT ANSWER =================
  function handleSelect(option) {
    const updated = [...answers];

    updated[currentIndex] = {
      question_id: currentQuestion.id,
      selected: option.toUpperCase() // ✅ SAFE
    };

    setAnswers(updated);
  }

  // ================= NEXT =================
  function handleNext() {
    if (!answers[currentIndex]) {
      return alert("Please select an answer");
    }

    setCurrentIndex((prev) => prev + 1);
  }

  // ================= SUBMIT =================
  async function handleSubmit() {
    if (!answers[currentIndex]) {
      return alert("Please select an answer");
    }

    try {
      setLoading(true);

      const result = await submitInterview({
      answers,
      domain,
      question_count: questionCount
     });

            navigate("/interview/result", {
        state: {
          result,
          domain,
          questionCount
        }
      });

    } catch (err) {
      console.error(err);
      alert(err.message || "Failed to submit interview");
    } finally {
      setLoading(false);
    }
  }

  const isLast = currentIndex === questions.length - 1;

  return (
    <div className="quiz-page">
      <div className="quiz-card">

        {/* ===== Header ===== */}
        <div className="quiz-header">
          <h2>
            {domain} — {questionCount} Questions
          </h2>
          <span className="progress-badge">
            {currentIndex + 1} / {questions.length}
          </span>
        </div>

        {/* ===== Question ===== */}
        <h3 className="quiz-question">
          {currentQuestion.question}
        </h3>

        {/* ===== Options ===== */}
        <div className="options-grid">
          {currentQuestion.options.map((opt, index) => {
            const optionLetter = ["A", "B", "C", "D"][index];

            return (
              <button
                key={index}
                className={`option-btn ${
                  answers[currentIndex]?.selected === optionLetter
                    ? "selected"
                    : ""
                }`}
                onClick={() => handleSelect(optionLetter)}
              >
                {optionLetter}. {opt}
              </button>
            );
          })}
        </div>

        {/* ===== Actions ===== */}
        <div className="quiz-actions">

          {/* Back button */}
          {currentIndex > 0 && (
            <button
              className="back-btn"
              onClick={() => setCurrentIndex((prev) => prev - 1)}
            >
              ← Previous
            </button>
          )}

          {!isLast ? (
            <button className="next-btn" onClick={handleNext}>
              Next →
            </button>
          ) : (
            <button
              className="submit-btn"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Interview"}
            </button>
          )}
        </div>

      </div>
    </div>
  );
}