import { useNavigate } from "react-router-dom";
import { useState } from "react";
import FeatureCard from "../components/FeatureCard";
import "../styles/dashboard.css";
import resumeImage from "../../../assets/resume-insights.svg";
import interviewImage from "../../../assets/interview-coach.svg";
import roadmapImage from "../../../assets/career-roadmap.svg";
import marketImage from "../../../assets/market-insights.svg";

const tools = [
  {
    title: "Resume Intelligence",
    description: "Scan your resume, surface ATS issues, and discover the skills that matter most.",
    details:
      "Analyze your resume for formatting, keywords, and role alignment, then get recommendations that help your experience stand out to recruiters and Applicant Tracking Systems.",
    points: [
      "Identify ATS compatibility risks and missing role-specific keywords.",
      "Improve phrasing, structure, and achievement-oriented language.",
      "Reveal skill gaps and match your resume to high-demand job profiles.",
    ],
    icon: "resume",
    image: resumeImage,
    path: "/resume-analyzer",
    accent: "violet",
  },
  {
    title: "Interview Studio",
    description: "Practice role-specific questions with guided scoring and confidence-building feedback.",
    details:
      "Train for interviews with realistic prompts, get instant scoring and feedback on your answers, and strengthen your communication for both technical and behavioral rounds.",
    points: [
      "Simulate interview questions tailored to your chosen role.",
      "Receive advice on clarity, relevance, and confidence.",
      "Track improvement across practice sessions.",
    ],
    icon: "interview",
    image: interviewImage,
    path: "/interview",
    accent: "blue",
  },
  {
    title: "Career Roadmaps",
    description: "Follow structured milestones from current skills to your next career destination.",
    details:
      "Build a personalized plan with milestones, recommended learning paths, and practical next steps that keep your career progression clear and achievable.",
    points: [
      "Map a step-by-step path from your current role to future goals.",
      "Get learning recommendations and certification guidance.",
      "Adjust your plan based on demand and personal timeline.",
    ],
    icon: "roadmap",
    image: roadmapImage,
    path: "/roadmaps",
    accent: "cyan",
  },
  {
    title: "Market Signals",
    description: "See demand, trending skills, and role insights before choosing your next move.",
    details:
      "Monitor market demand, skill trends, and salary ranges so you can make smarter decisions about which roles to pursue and when to pivot.",
    points: [
      "See hiring demand and compensation trends for your target roles.",
      "Compare in-demand skills across industries and locations.",
      "Use data-driven insight to prioritize your next move.",
    ],
    icon: "market",
    image: marketImage,
    path: "/market-insights",
    accent: "indigo",
  },
];

function ToolDetailIcon({ type }) {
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

export default function Dashboard() {
  const navigate = useNavigate();
  const [domain] = useState(() => localStorage.getItem("selectedDomain") || "");

  return (
    <div className="dashboard-container">
      <section className="dashboard-hero">
        <div className="hero-copy">
          <div className="hero-kicker">
            <span>AI career command center</span>
          </div>

          <h1>
            Your AI-powered <span className="highlight">career dashboard</span>
          </h1>

          <p>
            Plan your next role with resume insights, interview practice,
            skill roadmaps, and market signals in one beautiful workspace.
          </p>

          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => navigate("/resume-analyzer")}>
              <span className="btn-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="M13 6l6 6-6 6" />
                </svg>
              </span>
              Analyze Resume
            </button>

            <button className="btn-secondary" onClick={() => navigate("/roadmaps") }>
              <span className="btn-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14" />
                  <path d="M5 12h14" />
                </svg>
              </span>
              Explore Roadmaps
            </button>
          </div>

          <div className="hero-stats" aria-label="SensAI highlights">
            <div>
              <strong>4</strong>
              <span>Smart tools</span>
            </div>
            <div>
              <strong>AI</strong>
              <span>Guided planning</span>
            </div>
            <div>
              <strong>Live</strong>
              <span>Career insights</span>
            </div>
          </div>

          <div className="hero-tool-strip">
            {tools.slice(0, 3).map((tool) => (
              <button
                key={tool.title}
                className={`hero-tool-card hero-tool-${tool.accent}`}
                onClick={() => navigate(tool.path)}
              >
                <img src={tool.image} alt="" />
                <span>{tool.title}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="hero-side-art" aria-hidden="true">
          <div className="side-orbit">
            <span className="orbit-dot dot-one" />
            <span className="orbit-dot dot-two" />
          </div>

          <div className="side-card side-card-resume">
            <img src={resumeImage} alt="" />
            <span>Resume scan</span>
          </div>

          <div className="side-card side-card-interview">
            <img src={interviewImage} alt="" />
            <span>Practice ready</span>
          </div>

          <div className="side-card side-card-market">
            <img src={marketImage} alt="" />
            <span>Market signals</span>
          </div>
        </div>
      </section>

      <section className="domain-widget">
        <div className="domain-card">
          <div>
            <span className="domain-status">{domain ? "Active career track" : "Start here"}</span>
            <h2>{domain || "No Career Domain Selected"}</h2>
            <p>
              {domain
                ? "Your dashboard is tuned for tailored roadmaps, interview practice, and market insights."
                : "Analyze your resume to unlock a personalized domain, skill gaps, and next-step recommendations."}
            </p>
          </div>

          <div className="domain-actions">
            <div className="domain-steps">
              <span>Resume</span>
              <span>Skills</span>
              <span>Roadmap</span>
            </div>

            <button className="change-domain-btn" onClick={() => navigate("/resume-analyzer")}>
              {domain ? "Change Domain" : "Analyze Resume"}
            </button>
          </div>
        </div>
      </section>

      <section className="quick-actions">
        {tools.map((tool) => (
          <button
            key={tool.title}
            className={`quick-action quick-${tool.accent}`}
            onClick={() => navigate(tool.path)}
          >
            <div className="quick-action-media">
              <img src={tool.image} alt="" />
            </div>
            <div className="quick-action-copy">
              <span>{tool.title}</span>
              <strong>Open</strong>
            </div>
            <span className="quick-action-chevron" aria-hidden="true">→</span>
          </button>
        ))}
      </section>



      <section className="tool-details">
        <div className="section-heading">
          <h2>Understand what each tool offers</h2>
          <p>
            Dive deeper into the capabilities of each SenSAI tool to maximize your career growth.
          </p>
        </div>

        <div className="tool-details-grid">
          {tools.map((tool, index) => (
            <div
              key={tool.title}
              className={`tool-detail-card tool-detail-${tool.accent}`}
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div className="tool-detail-header">
                <div className="tool-detail-badge">
                  <ToolDetailIcon type={tool.icon} />
                </div>
                <div className="tool-detail-arrow" aria-hidden="true">
                  →
                </div>
              </div>

              <div className="tool-detail-image">
                <img src={tool.image} alt="" />
              </div>

              <div className="tool-detail-copy">
                <h3>{tool.title}</h3>
                <p>{tool.details}</p>
                <ul className="tool-detail-list">
                  {tool.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              <div className="tool-detail-footer">
                <button
                  className="tool-detail-button"
                  type="button"
                  onClick={() => navigate(tool.path)}
                >
                  Explore {tool.title}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
