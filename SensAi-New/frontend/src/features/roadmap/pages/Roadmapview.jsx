import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchRoadmapByDomain } from "../api/roadmapApi";
import "../styles/roadmap.css";


export default function RoadmapView() {
  const { domain } = useParams();

  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadRoadmap() {
      try {
        const data = await fetchRoadmapByDomain(domain);
        setRoadmap(data);
      } catch (err) {
        setError("Failed to load roadmap");
      } finally {
        setLoading(false);
      }
    }

    loadRoadmap();
  }, [domain]);

  if (loading) return <p>Loading roadmap...</p>;
  if (error) return <p>{error}</p>;
  if (!roadmap) return <p>No roadmap found.</p>;

  return (
  <div className="roadmap-container">
    <h2 className="roadmap-title">{roadmap.domain}</h2>
    <p className="roadmap-duration">
      <strong>Duration:</strong> {roadmap.duration}
    </p>

    <p className="roadmap-overview">{roadmap.overview}</p>

    {roadmap.timeline.map((step, index) => (
      <div key={index} className="phase-card">
        <h3 className="phase-title">
          {step.phase} — {step.title} ({step.weeks})
        </h3>

        <p className="section-heading">Why:</p>
        <p>{step.why}</p>

        <p className="section-heading">What you will do:</p>
        <ul>
          {step.job_tasks.map((task, i) => (
            <li key={i}>{task}</li>
          ))}
        </ul>

        <p className="section-heading">Real-world examples:</p>
        <ul>
          {step.real_world_example.map((ex, i) => (
            <li key={i}>{ex}</li>
          ))}
        </ul>

        <p className="section-heading">Resources:</p>
        <ul>
          {step.resources.map((res, i) => (
            <li key={i}>
              <a href={res.link} target="_blank" rel="noreferrer">
                {res.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);


  
}
