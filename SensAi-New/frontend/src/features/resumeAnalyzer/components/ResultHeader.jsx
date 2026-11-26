import { useNavigate } from "react-router-dom";

const ResultHeader = () => {
  const navigate = useNavigate();

  return (
    <div className="result-header">
      <button onClick={() => navigate("/")}>← Start New Analysis</button>
      <h1>Resume Analysis Report</h1>
      <p>Insights & ATS-style recommendations optimized for your role</p>
    </div>
  );
};

export default ResultHeader;
