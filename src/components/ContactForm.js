import React, { useState } from "react";
import api from "../services/api";

const ContactForm = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    subject: "",
    message: "",
    university: "",
    program: "",
    intake: "",
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email is invalid";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.country.trim()) newErrors.country = "Country is required";
    if (!formData.subject) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    else if (formData.message.length > 1000)
      newErrors.message = "Message is too long (max 1000 characters)";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    try {
      await api.contacts.submit(formData);
      alert(
        "Your message has been sent successfully! We will get back to you soon."
      );
      onClose();
    } catch (error) {
      alert("Error sending message: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const subjects = [
    "General Inquiry",
    "Admission Process",
    "Scholarship Information",
    "Document Requirements",
    "Visa Information",
    "Other",
  ];

  return (
    <div className="contact-form-overlay">
      <div className="contact-form">
        <div className="form-header">
          <h2>Contact Us</h2>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className={errors.name ? "error" : ""}
                placeholder="Enter your full name"
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className={errors.email ? "error" : ""}
                placeholder="your.email@example.com"
              />
              {errors.email && (
                <span className="error-text">{errors.email}</span>
              )}
            </div>

            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                className={errors.phone ? "error" : ""}
                placeholder="+1 (555) 123-4567"
              />
              {errors.phone && (
                <span className="error-text">{errors.phone}</span>
              )}
            </div>

            <div className="form-group">
              <label>Country *</label>
              <input
                type="text"
                value={formData.country}
                onChange={(e) => handleInputChange("country", e.target.value)}
                className={errors.country ? "error" : ""}
                placeholder="Your country of residence"
              />
              {errors.country && (
                <span className="error-text">{errors.country}</span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label>Subject *</label>
            <select
              value={formData.subject}
              onChange={(e) => handleInputChange("subject", e.target.value)}
              className={errors.subject ? "error" : ""}
            >
              <option value="">Select a subject</option>
              {subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
            {errors.subject && (
              <span className="error-text">{errors.subject}</span>
            )}
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label>University of Interest</label>
              <input
                type="text"
                value={formData.university}
                onChange={(e) =>
                  handleInputChange("university", e.target.value)
                }
                placeholder="University name (optional)"
              />
            </div>

            <div className="form-group">
              <label>Program of Interest</label>
              <input
                type="text"
                value={formData.program}
                onChange={(e) => handleInputChange("program", e.target.value)}
                placeholder="Program name (optional)"
              />
            </div>

            <div className="form-group">
              <label>Intake Preference</label>
              <select
                value={formData.intake}
                onChange={(e) => handleInputChange("intake", e.target.value)}
              >
                <option value="">Select intake</option>
                <option value="Fall">Fall</option>
                <option value="Spring">Spring</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Message *</label>
            <textarea
              value={formData.message}
              onChange={(e) => handleInputChange("message", e.target.value)}
              className={errors.message ? "error" : ""}
              rows="6"
              placeholder="Please describe your inquiry in detail..."
            />
            <div className="char-count">
              {formData.message.length}/1000 characters
            </div>
            {errors.message && (
              <span className="error-text">{errors.message}</span>
            )}
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;

