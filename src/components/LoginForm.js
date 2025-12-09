import React, { useState } from "react";
import "../styles/Login.css";
import { useNavigate } from "react-router-dom";

function LoginForm() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      alert("Email and password are required");
      return;
    }

    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const result = await res.json();

      if (res.status === 200) {
        alert("Login successful");
        if (result.user)
          localStorage.setItem("user", JSON.stringify(result.user));
        navigate("/menu");
      } else {
        alert(result.message || "Login failed");
      }
    } catch (err) {
      alert("Something went wrong. Try again.");
    }
  };

  return (
    <div className="login-card">
      <h2 className="login-title">WELCOME BACK</h2>
      <p className="login-subtitle">Please enter your details</p>

      <div className="form-group">
        <label>Email address</label>
        <input
          type="text"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      {/* Password with Eye Icon */}
      <div className="form-group">
        <label>Password</label>
        <div className="password-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <span
            className="eye-icon"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "🙈" : "👁️"}
          </span>
        </div>
      </div>

      <p className="forgot-text">Forgot Password?</p>

      <button className="login-btn" onClick={handleLogin}>
        Login
      </button>

      <button className="google-btn">
        <img
          src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
          alt="Google"
        />
        Sign in with Google
      </button>

      <p className="signup-text">
        Don’t have an account?{" "}
        <span onClick={() => navigate("/signup")}>Sign Up</span>
      </p>
    </div>
  );
}

export default LoginForm;
