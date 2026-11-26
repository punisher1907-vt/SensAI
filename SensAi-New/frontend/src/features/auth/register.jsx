import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css"; // reuse same CSS

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      return setError("Passwords do not match");
    }

    try {
      const res = await fetch("http://localhost:5000/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username: form.username,
          email: form.email,
          password: form.password
        })
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.msg || "Registration failed");
      } else {
        alert("Registration successful!");
        navigate("/login");
      }
    } catch {
      setError("Server error");
    }
  };

  return (
    <div className="login-container">
      <div className="login-wrapper">

        {/* LEFT SIDE */}
        <div className="login-left">
          <h2>SensAI</h2>
          <p className="tagline">Start your AI-powered journey</p>

          <ul>
            <li>✔ Create your profile</li>
            <li>✔ Get smart career insights</li>
            <li>✔ Track your progress</li>
          </ul>
        </div>

        {/* RIGHT SIDE */}
        <div className="login-right">
          <h2>Create Account 🚀</h2>
          <p className="subtitle">Join and get started</p>

          {error && <p className="error">{error}</p>}

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={form.username}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email address"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />

            <button type="submit">Create Account</button>
          </form>

          <p className="switch-text">
            Already have an account?{" "}
            <span onClick={() => navigate("/login")}>
              Login
            </span>
          </p>
        </div>

      </div>
    </div>
  );
};


export default Register;