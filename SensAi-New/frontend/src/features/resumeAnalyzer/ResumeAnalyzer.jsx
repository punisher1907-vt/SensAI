import { useState, useEffect } from "react"; // 🔥 added useEffect
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./resumeAnalyzer.css";

const ResumeAnalyzer = () => {
  const [name, setName] = useState("");
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // 🔥 AUTO-FILL NAME FROM BACKEND
  useEffect(() => {
    fetch("http://localhost:5000/auth/me", {
      credentials: "include",
    })
      .then(res => res.json())
      .then(data => {
        if (data.username) {
          setName(data.username); // auto-fill
        }
      })
      .catch(() => {
        setError("Unable to fetch user info");
      });
  }, []);

  const readFileAsBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("User not loaded. Please login again.");
      return;
    }

    if (!resume) {
      setError("Please upload a resume PDF");
      return;
    }

    if (resume.type !== "application/pdf") {
      setError("Only PDF files are allowed");
      return;
    }

    const formData = new FormData();
    formData.append("resume", resume);
    formData.append("name", name);

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/analyze-resume",
        formData,
        {
          withCredentials: true,
        }
      );

      const base64Pdf = await readFileAsBase64(resume);

      const { filename, analysis, comparison } = response.data;

      navigate("/domains", {
        state: {
          filename,
          analysis,
          comparison,
          previewPdf: base64Pdf,
          name,
        },
      });

    } catch (err) {
      if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else {
        setError("Server error. Please check backend logs.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="resume-page">
      <div className="resume-card">
        <h1 className="resume-title">Resume Analyzer</h1>

        <p className="resume-subtitle">
          Upload your resume and SensAI will analyze your skills and recommend
          the best career domains for you.
        </p>

        <form onSubmit={handleSubmit} className="resume-form">
          {/* 🔥 NAME (AUTO-FILLED & READ-ONLY) */}
          <div className="form-group">
            <label>Your Name</label>
            <input
              type="text"
              value={name}
              readOnly // 🔥 prevents manual editing
            />
          </div>

          {/* Upload */}
          <div className="form-group">
            <label>Upload Resume (PDF)</label>
            <input
              type="file"
              accept=".pdf"
              onChange={(e) => setResume(e.target.files[0])}
            />
          </div>

          {/* Button */}
          <button className="analyze-btn" type="submit" disabled={loading}>
            {loading ? "Analyzing..." : "Analyze Resume"}
          </button>

          {error && <p className="error-text">{error}</p>}
        </form>
      </div>
    </div>
  );
};

export default ResumeAnalyzer;