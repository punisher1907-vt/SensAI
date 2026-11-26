import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/auth/login", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        navigate("/dashboard");
      } else {
        setMsg(data.msg || "Login failed");
      }
    } catch {
      setMsg("Server error");
    }
  };

  return (
    <div className="login-container">
      <div className="login-wrapper">

        {/* LEFT SIDE */}
        <div className="login-left">
          <h2>SensAI</h2>
          <p className="tagline">Your personalized AI career coach</p>

          <ul>
            <li>✔ Build your profile</li>
            <li>✔ Enhance resume insights</li>
            <li>✔ Track learning growth</li>
          </ul>
        </div>

        {/* RIGHT SIDE */}
        <div className="login-right">
          <h2>Welcome Back 👋</h2>
          <p className="subtitle">Login to continue</p>

          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit">Login</button>
          </form>

          <p className="switch-text">
            New user?{" "}
            <span onClick={() => navigate("/register")}>
              Create account
            </span>
          </p>

          {msg && <p className="error">{msg}</p>}
        </div>

      </div>
    </div>
  );
}