import React, { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleSubmit = async () => {
    // Frontend validation
    if (formData.name.trim().length < 2) {
      setError("Name should be at least 2 characters");
      return;
    }
    const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    if (!emailRegex.test(formData.email)) {
      setError("Enter a valid email");
      return;
    }
    if (formData.message.trim().length < 5) {
      setError("Message should be at least 5 characters");
      return;
    }

    // Send POST request to backend
    try {
      const res = await fetch("http://localhost:5000/api/contact/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess(data.message);
        setFormData({ name: "", email: "", message: "" });
      } else {
        setError(data.message || "Failed to send message");
      }
    } catch (err) {
      setError("Server error. Try again later.");
    }
  };

  return (
    <div className="contact-card">

      <div className="contact-left">
        <h2>Contact Us</h2>
        <p>Have a question or want to get started?</p>
        <p>📧 cozycup3business@gmail.com</p>
        <p>📞 9110479709</p>
        <p>📍 Coffee Bean Lane, Udupi Diana</p>
      </div>

      <div className="contact-form">
        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}
        <input type="text" placeholder="Name" name="name" value={formData.name} onChange={handleChange} />
        <input type="email" placeholder="Email" name="email" value={formData.email} onChange={handleChange} />
        <textarea placeholder="Message" name="message" value={formData.message} onChange={handleChange}></textarea>
        <button onClick={handleSubmit}>Send Message</button>
      </div>

    </div>
  );
}

export default Contact;
