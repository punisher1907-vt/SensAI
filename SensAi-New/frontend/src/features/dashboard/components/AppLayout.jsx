import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";

const navItems = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Resume", path: "/resume-analyzer" },
  { label: "Interview", path: "/interview" },
  { label: "Roadmaps", path: "/roadmaps" },
  { label: "Market", path: "/market-insights" },
];

export default function AppLayout() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    fetch("http://localhost:5000/check-session", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.msg === "Logged in") {
          setUsername(data.username);
        }
      });
  }, []);

  const handleLogout = async () => {
    await fetch("http://localhost:5000/auth/logout", {
      method: "POST",
      credentials: "include",
    });

    navigate("/login");
  };

  return (
    <div>
      {/* ===== NAVBAR ===== */}
      <div className="navbar">
        {/* LEFT */}
        <div className="navbar-left">
          <div className="nav-logo" onClick={() => navigate("/dashboard")}>
            SensAI
          </div>

          <div className="nav-links" aria-label="Primary navigation">
            {navItems.map((item) => (
              <button
                key={item.path}
                className={location.pathname === item.path ? "nav-link active" : "nav-link"}
                onClick={() => navigate(item.path)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="navbar-right">
          <span className="nav-user">
            {username ? `User: ${username}` : "User"}
          </span>

          <button className="nav-btn-danger" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {/* PAGE CONTENT */}
      <Outlet />
    </div>
  );
}
