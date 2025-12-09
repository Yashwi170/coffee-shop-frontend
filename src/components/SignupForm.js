// src/components/SignupForm.jsx
import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Signup.css";

export default function SignupForm() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [mobile, setMobile] = useState("");
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [preview, setPreview] = useState(null);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Validators
  const validators = {
    name: (v) => (v.trim() ? "" : "Name is required"),
    email: (v) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!v.trim()) return "Email is required";
      if (!emailRegex.test(v)) return "Please enter a valid email address";
      return "";
    },
    password: (v) => (v.length >= 6 ? "" : "Password must be at least 6 characters"),
    confirmPassword: (v, all) => (v === all.password ? "" : "Passwords do not match"),
    mobile: (v) => (/^[0-9]{10}$/.test(v) ? "" : "Mobile must be exactly 10 digits"),
  };

  const validateAll = () => {
    const values = { name, email, password, confirmPassword, mobile };
    const newErrors = {};
    Object.keys(validators).forEach((key) => {
      const msg = key === "confirmPassword" ? validators[key](values[key], { password }) : validators[key](values[key]);
      if (msg) newErrors[key] = msg;
    });
    return newErrors;
  };

  // Profile photo handling
  const handleProfilePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate type & size
    if (!file.type.match(/image\/(jpeg|jpg|png)/)) {
      alert("Please select a JPG, JPEG, or PNG image.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      alert("Image size must be less than 2MB");
      return;
    }

    setProfilePhoto(file);
    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleProfileCircleClick = () => fileInputRef.current?.click();

  // Signup handler
  const handleSignup = async () => {
    if (submitting) return;

    const newErrors = validateAll();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      const firstErr = Object.keys(newErrors)[0];
      document.querySelector(`[name="${firstErr}"]`)?.focus();
      return;
    }

    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("email", email.trim().toLowerCase());
      formData.append("password", password);
      formData.append("confirmPassword", confirmPassword);
      formData.append("mobile", mobile);
      if (profilePhoto) formData.append("profilePhoto", profilePhoto);

      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();

      if (res.ok || res.status === 201) {
        alert(result.message || "Signup successful! Please login.");
        navigate("/login");
      } else if (res.status === 409) {
        alert(result.message || "Email already exists. A notification has been sent.");
      } else {
        alert(result.message || "Signup failed. Please try again.");
      }
    } catch (err) {
      console.error("Signup error:", err);
      alert("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="signup-card">
      <h2 className="signup-title">CREATE YOUR ACCOUNT</h2>

      {/* Profile Circle */}
      <div className="profile-circle-wrapper">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/jpg,image/png"
          onChange={handleProfilePhotoChange}
          style={{ display: "none" }}
        />
        <div className="profile-circle" onClick={handleProfileCircleClick}>
          {preview ? <img src={preview} alt="preview" className="profile-img" /> : <div className="profile-placeholder">👤</div>}
        </div>
      </div>

      {/* Form Fields */}
      {["name", "email", "mobile"].map((field) => (
        <div className="form-group" key={field}>
          <label>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
          <input
            name={field}
            type={field === "email" ? "email" : "text"}
            placeholder={`Enter your ${field}`}
            value={field === "name" ? name : field === "email" ? email : mobile}
            onChange={(e) => {
              if (field === "name") setName(e.target.value);
              else if (field === "email") setEmail(e.target.value);
              else setMobile(e.target.value);

              // Clear error on change
              if (errors[field]) setErrors({ ...errors, [field]: "" });
            }}
          />
          {errors[field] && <div className="input-error">{errors[field]}</div>}
        </div>
      ))}

      {/* Password Fields */}
      {[
        { label: "Password", value: password, setter: setPassword, show: showPassword, toggle: setShowPassword },
        { label: "Confirm Password", value: confirmPassword, setter: setConfirmPassword, show: showConfirm, toggle: setShowConfirm },
      ].map(({ label, value, setter, show, toggle }) => (
        <div className="form-group password-group" key={label}>
          <label>{label}</label>
          <div className="password-input-container">
            <input type={show ? "text" : "password"} placeholder={label} value={value} onChange={(e) => setter(e.target.value)} />
            <span className="eye-icon" onClick={() => toggle(!show)}>{show ? "🙈" : "👁️"}</span>
          </div>
          {errors[label === "Password" ? "password" : "confirmPassword"] && (
            <div className="input-error">{errors[label === "Password" ? "password" : "confirmPassword"]}</div>
          )}
        </div>
      ))}

      <button className="signup-btn" onClick={handleSignup} disabled={submitting}>
        {submitting ? "Signing up..." : "Sign Up"}
      </button>
    </div>
  );
}
