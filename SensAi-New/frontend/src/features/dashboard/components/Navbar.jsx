import { useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const goDashboard = () => {
    navigate("/");
  };

  if (location.pathname === "/") return null;

  return (
    <div className="navbar">
      <div className="navbar-left" onClick={goDashboard}>
        <span className="nav-logo">SensAI</span>
      </div>

      <div className="navbar-right">
        <button onClick={goDashboard} className="nav-btn">
          Dashboard
        </button>
      </div>
    </div>
  );
}
