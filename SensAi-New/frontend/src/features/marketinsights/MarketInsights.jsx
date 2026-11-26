import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { fetchMarketInsightsByRole } from "./marketInsightsApi";
import "./MarketInsights.css";

const MONTH_ORDER = [
  "Jan","Feb","Mar","Apr","May","Jun",
  "Jul","Aug","Sep","Oct","Nov","Dec"
];

function formatLPA(num) {
  if (typeof num !== "number") return "-";
  const hasDecimal = num % 1 !== 0;
  return hasDecimal ? num.toFixed(1) : num.toFixed(0);
}

export default function MarketInsights() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [marketInfo, setMarketInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const fromResumeAnalyzer =
    state?.skills?.length > 0 || state?.recommendedSkills?.length > 0;

  // ============================
  // Determine domain
  // ============================

  const selectedRole =
    state?.role || localStorage.getItem("selectedDomain");

  useEffect(() => {
    if (!selectedRole) {
      navigate("/resume-analyzer");
      return;
    }

    async function fetchInsights() {
      try {
        setLoading(true);
        setApiError("");

        const data = await fetchMarketInsightsByRole(selectedRole);
        setMarketInfo(data);

        if (!data) {
          setApiError(`No market data found for "${selectedRole}"`);
        }
      } catch (err) {
        setApiError("Failed to fetch market insights");
      } finally {
        setLoading(false);
      }
    }

    fetchInsights();
  }, [selectedRole, navigate]);

  if (loading) {
    return (
      <div className="mi-page">
        <div className="mi-header">
          <button
            className="mi-btn"
            onClick={() =>
              navigate(fromResumeAnalyzer ? "/result" : "/")
            }
          >
            {fromResumeAnalyzer ? "← Back to Resume Report" : "← Dashboard"}
          </button>

          <h1>Market Insights</h1>
          <p>Loading market data...</p>
        </div>
      </div>
    );
  }

  if (apiError) {
    return (
      <div className="mi-page">
        <div className="mi-header">
          <button
            className="mi-btn"
            onClick={() =>
              navigate(fromResumeAnalyzer ? "/result" : "/")
            }
          >
            {fromResumeAnalyzer ? "← Back to Resume Report" : "← Dashboard"}
          </button>

          <h1>Market Insights</h1>
          <p style={{ color: "tomato" }}>{apiError}</p>
        </div>
      </div>
    );
  }

  if (!marketInfo) return null;

  const { skills = [], recommendedSkills = [] } = state || {};

  const salary = marketInfo.salaryLPA || { min: 0, avg: 0, max: 0 };
  const jobsAvailable = marketInfo.jobsAvailable || 0;
  const hiringTrend = marketInfo.hiringLastYearMonthly || {};

  const monthValues = MONTH_ORDER.map((m) => hiringTrend[m] || 0);
  const totalHires = monthValues.reduce((sum, v) => sum + v, 0);
  const maxMonthValue = Math.max(...monthValues, 1);

  const CHART_HEIGHT = 170;

  return (
    <div className="mi-page">
      <div className="mi-header">
        <button
          className="mi-btn"
          onClick={() =>
            navigate(fromResumeAnalyzer ? "/result" : "/")
          }
        >
          {fromResumeAnalyzer ? "← Back to Resume Report" : "← Dashboard"}
        </button>

        <h1>Market Insights</h1>
        <p>
          Domain: <b>{selectedRole}</b>
        </p>

        {marketInfo.coverage?.note && (
          <p className="mi-muted">{marketInfo.coverage.note}</p>
        )}
      </div>

      <div className="mi-container">
        <div className="mi-grid">

          <div className="mi-card">
            <h3>Salary (LPA)</h3>
            <p className="mi-big">
              {formatLPA(salary.min)} - {formatLPA(salary.max)} LPA
            </p>
            <p className="mi-muted">
              Avg: {formatLPA(salary.avg)} LPA
            </p>
          </div>

          <div className="mi-card">
            <h3>Job Availability</h3>
            <p className="mi-big">
              {jobsAvailable.toLocaleString("en-IN")}
            </p>
            <p className="mi-muted">
              Based on dataset job postings count
            </p>
          </div>

        </div>

        <div className="mi-card">
          <h3>Hiring Trend (Month-wise)</h3>

          <div className="mi-bar-row">
            {MONTH_ORDER.map((m) => {
              const v = hiringTrend[m] || 0;

              const barHeightPx =
                maxMonthValue === 0
                  ? 10
                  : Math.max(
                      10,
                      Math.round((v / maxMonthValue) * CHART_HEIGHT)
                    );

              return (
                <div key={m} className="mi-bar-item" title={`${m}: ${v}`}>
                  <div className="mi-bar-wrapper">
                    <span className="mi-bar-value">{v}</span>

                    <div
                      className="mi-bar"
                      style={{ height: `${barHeightPx}px` }}
                    />
                  </div>

                  <span className="mi-bar-label">{m}</span>
                </div>
              );
            })}
          </div>

          <div className="mi-bar-footer">
            Total: {totalHires.toLocaleString("en-IN")} | Max:{" "}
            {maxMonthValue.toLocaleString("en-IN")}
          </div>
        </div>

        {skills?.length > 0 && (
          <div className="mi-card">
            <h3>Your Skills (From Resume)</h3>

            <div className="mi-chip-container">
              {skills.map((s, i) => (
                <span key={i} className="mi-chip mi-chip-green">
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {recommendedSkills?.length > 0 && (
          <div className="mi-card">
            <h3>Recommended Skills (To Learn)</h3>

            <div className="mi-chip-container">
              {recommendedSkills.map((s, i) => (
                <span key={i} className="mi-chip mi-chip-yellow">
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}