import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./resumeResult.css";

const ResumeResult = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state || !state.analysis) {
    return <p>No data found</p>;
  }

  // ✅ ADDED comparison
  const { filename, analysis, previewPdf, comparison } = state;

  console.log("FULL ANALYSIS OBJECT:", analysis);
console.log("QUALITY SCORE:", analysis?.quality_score);

  const [selectedDomain, setSelectedDomain] = useState(null);

  // Load domain from localStorage on refresh
  useEffect(() => {
    const savedDomain = localStorage.getItem("selectedDomain");
    if (savedDomain) {
      setSelectedDomain(savedDomain);
    }
  }, []);

  // ============================
  // Handle Domain Selection
  // ============================
  const handleDomainSelect = (domain) => {
    localStorage.setItem("selectedDomain", domain);
    setSelectedDomain(domain);
  };

  // ============================
  // DOMAIN SELECTION SCREEN
  // ============================
  if (!selectedDomain) {
    return (
      <div className="result-page">
        <div className="result-header">
          <h1>Recommended Career Domains</h1>
          <p>
            Based on your resume, these domains match your profile the best.
            Select one to continue.
          </p>
        </div>

        <div className="domain-wrapper">
          <div className="domain-selection-container">
            {analysis.recommended_domains?.map((d, i) => (
              <div key={i} className="domain-select-card">
                <h2>{d.domain}</h2>
                <p className="match-score">{d.score}% Match</p>

                <button
                  className="select-domain-btn"
                  onClick={() => handleDomainSelect(d.domain)}
                >
                  Choose Domain
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ============================
  // GET DATA FOR SELECTED DOMAIN
  // ============================

  const selectedDomainData = analysis.recommended_domains?.find(
    (d) => d.domain === selectedDomain
  );

  const domainSkills = selectedDomainData?.matched_skills || [];
  const skillsToLearn = selectedDomainData?.missing_skills || [];

  // ============================
  // RESUME ANALYSIS SCREEN
  // ============================

  return (
    <div className="result-page">

      {/* Header */}
      <div className="result-header">
        <div className="header-row">

          <button
            className="back-btn"
            onClick={() => {
              localStorage.removeItem("selectedDomain");
              navigate("/");
            }}
          >
            ← Start New Analysis
          </button>

          <button
            className="back-btn"
            onClick={() =>
              navigate("/market-insights", {
                state: {
                  role: selectedDomain,
                  skills: domainSkills,
                  recommendedSkills: skillsToLearn,
                },
              })
            }
          >
            View Market Insights →
          </button>

        </div>

        <div className="header-text">
          <h1>Resume Analysis Report</h1>
          <p>Domain Selected: <b>{selectedDomain}</b></p>
        </div>
      </div>

      {/* Result Content */}
      <div className="result-container">
        <div className="result-card">
          <div className="result-grid">

            {/* LEFT COLUMN */}
            <div className="left-panel">

            <div className="score-box">

  {/* LEFT */}
  <div className="score-text">
    <h3>Resume Score</h3>
    <p className="score-desc">Good Potential</p>

    <div className="score-value">
      {analysis?.quality_score ?? 0}
      <span>/100</span>
    </div>
  </div>

  {/* RIGHT */}
  <div className="score-circle-wrapper">
    <div
      className="score-circle"
      style={{
        background: `conic-gradient(
          #4f46e5 ${(analysis?.quality_score ?? 0) * 3.6}deg,
          #e2e8f0 ${(analysis?.quality_score ?? 0) * 3.6}deg
        )`,
      }}
    >
      <div className="score-circle-inner">
        {analysis?.quality_score ?? 0}%
      </div>
    </div>
  </div>

</div>

             

              {/* 🔥 NEW: COMPARISON SECTION */}
              {comparison && (
  <div className="card">
    <h3>Resume Improvement</h3>

    {/* 🟡 SAME RESUME */}
    {comparison.same_resume ? (
      <p style={{ color: "orange" }}>
        No changes detected. You uploaded the same resume.
      </p>
    ) : comparison.different_person ? (
      /* 🔴 DIFFERENT PERSON */
      <p style={{ color: "red" }}>
        Different person's resume detected. Comparison not possible.
      </p>
    ) : (
      /* 🟢 NORMAL COMPARISON */
      <>
        <p>
          <b>Score Change:</b>{" "}
          {comparison.score_improvement > 0 ? "+" : ""}
          {comparison.score_improvement}
        </p>

        <div style={{ marginTop: "10px" }}>
          <b>Skills Added:</b>
          {comparison.added_skills.length === 0 ? (
            <p>No new skills added</p>
          ) : (
            <ul>
              {comparison.added_skills.map((s, i) => (
                <li key={i} style={{ color: "lightgreen" }}>
                  + {s}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div style={{ marginTop: "10px" }}>
          <b>Skills Removed:</b>
          {comparison.removed_skills.length === 0 ? (
            <p>No skills removed</p>
          ) : (
            <ul>
              {comparison.removed_skills.map((s, i) => (
                <li key={i} style={{ color: "salmon" }}>
                  - {s}
                </li>
              ))}
            </ul>
          )}
        </div>
      </>
    )}
  </div>
)}

              

              {/* Summary */}
              <div className="card">
                <h3>Summary</h3>
                <p><b>File:</b> {filename}</p>
                <p><b>Domain:</b> {selectedDomain}</p>
              </div>

              {/* Health */}
              <div className="card">
                <h3>Resume Health</h3>
                <p>Email: {analysis.health_checks?.has_email ? "Yes" : "No"}</p>
                <p>Phone: {analysis.health_checks?.has_phone ? "Yes" : "No"}</p>
                <p>
                  Readability: {analysis.health_checks?.readability_feedback}
                </p>
              </div>

            </div>

            {/* CENTER COLUMN */}
            <div className="center-panel">

              <div className="card">
                <h3>Domain Skills Identified</h3>

                <div className="chip-container">
                  {domainSkills.length === 0 ? (
                    <p>No matching skills found</p>
                  ) : (
                    domainSkills.map((s, i) => (
                      <span key={i} className="chip">{s}</span>
                    ))
                  )}
                </div>

              </div>

              <div className="card">
                <h3>Skills to Learn</h3>

                <div className="chip-container">
                  {skillsToLearn.length === 0 ? (
                    <p>No skill gaps detected</p>
                  ) : (
                    skillsToLearn.map((s, i) => (
                      <span key={i} className="chip">{s}</span>
                    ))
                  )}
                </div>

              </div>

              <div className="card">
                <h3>Soft Skills</h3>

                <ul>
                  {analysis.soft_skills?.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>

              </div>

            </div>

            {/* RIGHT COLUMN */}
            <div className="right-panel">

              <div className="card sticky">
                <h3>Resume Preview</h3>

                {previewPdf ? (
                  <object
                    data={previewPdf}
                    type="application/pdf"
                    width="100%"
                    height="460px"
                  >
                    <p>PDF preview not supported.</p>
                  </object>
                ) : (
                  <p>No preview available</p>
                )}
              </div>

            </div>

          </div>
        </div>
      </div>

    </div>
  );
};

export default ResumeResult;