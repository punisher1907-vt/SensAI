import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

function FeatureIcon({ type }) {
  const icons = {
    resume: (
      <path d="M7 3h7l3 3v15H7V3Zm7 0v4h4M10 11h7M10 15h7M10 19h4" />
    ),
    interview: (
      <path d="M6 6h12v9H9l-3 3V6Zm4 4h4M10 13h7" />
    ),
    roadmap: (
      <path d="M5 18c3-7 11-5 14-12M7 6h4v4H7V6Zm6 8h4v4h-4v-4Z" />
    ),
    market: (
      <path d="M5 19V5M5 19h15M9 16v-5M13 16V8M17 16v-9" />
    ),
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        {icons[type] || icons.resume}
      </g>
    </svg>
  );
}

export default function FeatureCard({ title, description, icon, image, path, accent = "violet" }) {
  const navigate = useNavigate();

  return (
    <div
      className={`feature-card feature-${accent}`}
      onClick={() => navigate(path)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          navigate(path);
        }
      }}
    >
      <div className="feature-card-head">
        <div className="feature-icon">
          <FeatureIcon type={icon} />
        </div>
        <span className="feature-arrow" aria-hidden="true">-&gt;</span>
      </div>

      {image && (
        <div className="feature-image-wrap">
          <img src={image} alt="" />
        </div>
      )}

      <div className="feature-card-copy">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      <button
        className="feature-btn"
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          navigate(path);
        }}
      >
        <span>Launch tool</span>
        <span className="feature-btn-icon" aria-hidden="true" />
      </button>
    </div>
  );
}
