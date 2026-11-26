const SkillInsights = ({ analysis }) => {
  if (!analysis) return null;

  const domainSkills = analysis.domain_skills || [];
  const missingSkills = analysis.missing_skills || [];
  const softSkills = analysis.soft_skills || [];

  return (
    <div className="skill-insights">

      <div className="card">
        <h3>Domain Skills Identified</h3>
        <div className="chip-group">
          {domainSkills.length > 0
            ? domainSkills.map(skill => (
                <span key={skill} className="chip">{skill}</span>
              ))
            : <p>No matching domain skills found.</p>}
        </div>
      </div>

      <div className="card">
        <h3>Skills to Learn</h3>
        <div className="chip-group warning">
          {missingSkills.length > 0
            ? missingSkills.map(skill => (
                <span key={skill} className="chip">{skill}</span>
              ))
            : <p>No missing skills. Great job!</p>}
        </div>
      </div>

      <div className="card">
        <h3>Soft Skills</h3>
        <ul>
          {softSkills.length > 0
            ? softSkills.map(skill => <li key={skill}>{skill}</li>)
            : <li>No soft skills detected.</li>}
        </ul>
      </div>

    </div>
  );
};

export default SkillInsights;
