import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/domainroadmap.css";

export default function RoadmapDomains() {
  const [domain, setDomain] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const selectedDomain = localStorage.getItem("selectedDomain");

    if (!selectedDomain) {
      setDomain("");
    } else {
      setDomain(selectedDomain);

      // Automatically redirect to roadmap for that domain
      navigate(`/roadmaps/${encodeURIComponent(selectedDomain)}`);
    }
  }, [navigate]);

  return (
    <div className="domain-roadmap-page">
      {!domain ? (
        <div className="domain-warning">
          <h2>No Domain Selected</h2>
          <p>
            Please analyze your resume first to get personalized career
            recommendations.
          </p>

          <button
            className="resume-btn"
            onClick={() => navigate("/resume-analyzer")}
          >
            Go to Resume Analyzer
          </button>
        </div>
      ) : (
        <p className="domain-roadmap-loading">
          Loading roadmap for {domain}...
        </p>
      )}
    </div>
  );
}