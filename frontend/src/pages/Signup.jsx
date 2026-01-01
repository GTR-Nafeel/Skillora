import React, { useState } from "react";
import axios from "axios";
import { User, Lock, Eye, EyeOff, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password1: "",
    password2: "",
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const [passwordErrors, setPasswordErrors] = useState([]);

  const handleChange = async (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    // Real-time password validation with Django's validators
    if (name === "password1" && value) {
      try {
        await axios.post(
          "http://127.0.0.1:8000/api/password/validate/",
          { password: value }
        );
        setPasswordErrors([]); // Valid password
      } catch (err) {
        const errors = err.response?.data?.password || [];
        setPasswordErrors(Array.isArray(errors) ? errors : [String(errors)]);
      }
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    if (form.password1 !== form.password2) {
      alert("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      await axios.post("http://127.0.0.1:8000/api/auth/registration/", {
        username: form.username,
        email: form.email,
        password1: form.password1,
        password2: form.password2,
      });

      alert("Signup successful! Please log in.");
      navigate("/login");
    } catch (err) {
      console.error("Signup error:", err.response?.data);
      if (err.response?.data) {
        const errorMessages = Object.entries(err.response.data)
          .map(([field, messages]) => {
            const messageText =
              Array.isArray(messages) && messages.length > 0
                ? messages.join(", ")
                : messages;
            return `${field}: ${messageText}`;
          })
          .join("\n");
        alert(errorMessages);
      } else {
        alert("Signup failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center vh-100"
      style={{
        background: "linear-gradient(135deg, #9013FE, #4A90E2)",
        padding: "20px",
      }}
    >
      <div
        className="card p-4 shadow-lg"
        style={{
          maxWidth: "400px",
          width: "100%",
          borderRadius: "15px",
          backgroundColor: "#fff",
        }}
      >
        <h2
          className="text-center mb-4"
          style={{ fontWeight: "bold", color: "#9013FE" }}
        >
          Create Account
        </h2>

        <form onSubmit={handleSignup}>
          {/* Username */}
          <div className="mb-3 input-group">
            <span className="input-group-text bg-light">
              <User />
            </span>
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

          {/* Email */}
          <div className="mb-3 input-group">
            <span className="input-group-text bg-light">
              <Mail />
            </span>
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="form-control"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="mb-3 input-group">
            <span className="input-group-text bg-light">
              <Lock />
            </span>
            <input
              type={showPassword ? "text" : "password"}
              name="password1"
              placeholder="Password"
              className="form-control"
              value={form.password1}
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

          {/* Password Errors */}
          {passwordErrors.length > 0 && (
            <ul style={{ color: "red", fontSize: "0.9em" }}>
              {passwordErrors.map((err, idx) => (
                <li key={idx}>{err}</li>
              ))}
            </ul>
          )}

          {/* Confirm Password */}
          <div className="mb-3 input-group">
            <span className="input-group-text bg-light">
              <Lock />
            </span>
            <input
              type={showPassword2 ? "text" : "password"}
              name="password2"
              placeholder="Confirm Password"
              className="form-control"
              value={form.password2}
              onChange={handleChange}
              required
            />
            <span
              className="input-group-text bg-light"
              style={{ cursor: "pointer" }}
              onClick={() => setShowPassword2(!showPassword2)}
            >
              {showPassword2 ? <EyeOff /> : <Eye />}
            </span>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn w-100"
            style={{
              backgroundColor: "#9013FE",
              color: "#fff",
              fontWeight: "bold",
              borderRadius: "8px",
              transition: "0.3s",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = "#6E0CC1")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "#9013FE")
            }
            disabled={loading}
          >
            {loading ? "Signing up..." : "Sign up"}
          </button>
        </form>

        <p className="text-center mt-3">
          Already have an account?{" "}
          <a
            href="/login"
            style={{ color: "#4A90E2", fontWeight: "bold" }}
          >
            Log in
          </a>
        </p>
      </div>
    </div>
  );
};

export default Signup;
