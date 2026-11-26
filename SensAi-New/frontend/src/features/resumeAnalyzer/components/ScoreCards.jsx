const ScoreCards = ({ analysis }) => {
  if (!analysis) return null;

  const domainSkills = analysis.domain_skills || [];
  const missingSkills = analysis.missing_skills || [];

  return (
    <div className="score-cards">
      <div className="score-card">
        <h4>Match</h4>
        <p>{analysis.match_score ?? 0}%</p>
      </div>

      <div className="score-card">
        <h4>Quality</h4>
        <p>{analysis.quality_score ?? 0}%</p>
      </div>

      <div className="score-card">
        <h4>Skills Matched</h4>
        <p>{domainSkills.length}</p>
      </div>

      <div className="score-card">
        <h4>Skills to Learn</h4>
        <p>{missingSkills.length}</p>
      </div>
    </div>
  );
};
export default ScoreCards;
