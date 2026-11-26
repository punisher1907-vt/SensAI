import { useLocation, useNavigate } from "react-router-dom";
import "./resumeResult.css";

export default function DomainSelection() {

  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state || !state.analysis) {
    return <p>No analysis data found</p>;
  }

  // 🔥 FIX: include comparison
  const { analysis, previewPdf, name, comparison, filename } = state;

  const selectDomain = (domain) => {

    localStorage.setItem("selectedDomain", domain);

    navigate("/result", {
      state: {
        analysis,
        previewPdf,
        name,
        filename,
        comparison, // 🔥 VERY IMPORTANT (fix)
        selectedDomain: domain
      }
    });

  };

  return (
    <div className="domain-selection-page">

      <h1>Recommended Career Domains</h1>

      <p>
        Based on your resume, these domains match your profile the best.
        Select one to continue.
      </p>

      <div className="domain-grid">

        {analysis.recommended_domains.map((d, i) => (

          <div key={i} className="domain-select-card">

            <h2>{d.domain}</h2>

            <p>{d.score}% Match</p>

            <button
              onClick={() => selectDomain(d.domain)}
            >
              Choose Domain
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}