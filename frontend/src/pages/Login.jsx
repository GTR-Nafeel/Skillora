import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Lock, Eye, EyeOff } from "lucide-react";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginErrors, setLoginErrors] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    setLoginErrors([]);
    setLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:8000/api/auth/login/", {
        username: form.username,
        password: form.password
      });
      localStorage.setItem("token", res.data.key);
      navigate("/");
    } catch (err) {
      if (err.response?.data) {
        const formatted = Object.entries(err.response.data).flatMap(
          ([field, messages]) =>
            Array.isArray(messages)
              ? messages.map((msg) => `${field}: ${msg}`)
              : `${field}: ${messages}`
        );
        setLoginErrors(formatted);
      } else {
        setLoginErrors(["Login failed. Please try again."]);
      }
    }
    setLoading(false);
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center vh-100"
      style={{ background: "linear-gradient(135deg, #4A90E2, #9013FE)", padding: "20px" }}
    >
      <div
        className="card p-4 shadow-lg"
        style={{ maxWidth: "400px", width: "100%", borderRadius: "15px", backgroundColor: "#fff" }}
      >
        <h2 className="text-center mb-4" style={{ fontWeight: "bold", color: "#4A90E2" }}>
          Welcome Back
        </h2>

        <form onSubmit={handleLogin}>
          <div className="mb-3 input-group">
            <span className="input-group-text bg-light"><User /></span>
            <input
              type="text"
              name="username"
              placeholder="Username"
              className="form-control"
              value={form.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3 input-group">
            <span className="input-group-text bg-light"><Lock /></span>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              className="form-control"
              value={form.password}
              onChange={handleChange}
              required
            />
            <span
              className="input-group-text bg-light"
              style={{ cursor: "pointer" }}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff /> : <Eye />}
            </span>
          </div>

          {loginErrors.length > 0 && (
            <ul className="error-list mb-3">
              {loginErrors.map((err, i) => (
                <li key={i} style={{ color: "red" }}>
                  {err}
                </li>
              ))}
            </ul>
          )}

          <button
            type="submit"
            className="btn w-100"
            style={{
              backgroundColor: "#4A90E2",
              color: "#fff",
              fontWeight: "bold",
              borderRadius: "8px",
              transition: "0.3s"
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = "#357ABD"}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = "#4A90E2"}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center mt-3">
          Don’t have an account?{" "}
          <a href="/signup" style={{ color: "#9013FE", fontWeight: "bold" }}>
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
