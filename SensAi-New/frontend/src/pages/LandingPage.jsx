import { Link } from "react-router-dom";
import "./landing.css";

const LandingPage = () => {
  return (
    <div className="dashboard-container">

      {/* ===== NAVBAR ===== */}
      <nav className="navbar">
        <div className="nav-left">
          <img src="/Sensai_logo.png" alt="logo" className="logo" />
          <h2>SENSAI</h2>
        </div>

        <div className="nav-right">
          <Link to="/login" className="nav-link">Sign In</Link>
          <Link to="/register">
            <button className="btn-primary">Sign Up</button>
          </Link>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            AI-Powered <span className="highlight">Career Assistant</span>
          </h1>

          <p>
            SensAI helps students and professionals analyze resumes,
            prepare for interviews, explore career paths, and gain
            real-time market insights using AI.
          </p>

          <div className="hero-buttons">
            <Link to="/register">
              <button className="btn-primary">Get Started</button>
            </Link>

            <Link to="/login">
              <button className="btn-secondary">Login</button>
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <img src="/Sensai_logo.png" alt="visual" />
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="features">
        <h2 className="section-title">What SensAI Offers</h2>

        <div className="features-grid">
          <Feature
            title="Resume Analyzer"
            desc="Upload your resume and get AI-powered feedback, skill gap analysis, and improvements."
          />

          <Feature
            title="Interview Preparation"
            desc="Practice real interview questions and get AI-based performance feedback."
          />

          <Feature
            title="Career Roadmaps"
            desc="Follow structured learning paths tailored to your domain and goals."
          />

          <Feature
            title="Market Insights"
            desc="Stay updated with trending skills, salaries, and job demand."
          />
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <p>© 2026 SensAI | Built for smarter careers</p>
      </footer>

    </div>
  );
};

const Feature = ({ title, desc }) => (
  <div className="feature-card">
    <h3>{title}</h3>
    <p>{desc}</p>
  </div>
);

export default LandingPage;