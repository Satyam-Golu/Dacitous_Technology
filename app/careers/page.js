"use client";

import { useState } from "react";
import { ArrowRight, Check, Send, Sparkles } from "lucide-react";
import styles from "./careers.module.css";

export default function Careers() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "Facility Manager",
    experience: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const jobs = [
    { title: "Facility Manager", type: "Full Time | 5+ Years Exp" },
    { title: "Assistant Facility Manager", type: "Full Time | 3+ Years Exp" },
    { title: "Operations Manager", type: "Full Time | 4+ Years Exp" },
    { title: "Security Officer", type: "Full Time | Ex-Servicemen Preferred" },
    { title: "Field Officer - Technical", type: "Full Time | Diploma/ITI" },
    { title: "Field Officer - Security", type: "Full Time | 2+ Years Exp" },
    { title: "Help Desk Executive", type: "Full Time | Graduate" },
    { title: "Fire & Safety Technician", type: "Full Time | ITI Certified" },
    { title: "Electrician & Plumber", type: "Full Time | ITI Certified" }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.phone) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: "",
          email: "",
          phone: "",
          position: "Facility Manager",
          experience: "",
          message: ""
        });
      }, 5000);
    }
  };

  const handleJobSelect = (title) => {
    setFormData(prev => ({ ...prev, position: title }));
    // Smooth scroll to form card on mobile
    const formElement = document.getElementById("applyForm");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="container">
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.subtitle}>JOIN OUR SQUAD</span>
          <h1 className={`${styles.title} gradient-text`}>Work With Us</h1>
          <p className={styles.desc}>
            We are looking for dedicated, client-focused professionals to manage operations, technical MEP configurations, and security. Apply to join our 15,000+ strong workforce.
          </p>
        </div>

        <div className={styles.careersLayout}>
          {/* Openings Grid */}
          <div className={`${styles.openingsCard} glass-panel`}>
            <h2 className={`${styles.cardTitle} gradient-text-alt`}>Current Openings</h2>
            <div className={styles.jobList}>
              {jobs.map((job, idx) => (
                <div key={idx} className={styles.jobItem}>
                  <div className={styles.jobMeta}>
                    <h3 className={styles.jobTitle}>{job.title}</h3>
                    <span className={styles.jobType}>{job.type}</span>
                  </div>
                  <button 
                    className={styles.applyBtn}
                    onClick={() => handleJobSelect(job.title)}
                  >
                    <span>Apply</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Contact / Apply form sticky card */}
          <div id="applyForm" className={`${styles.formCard} glass-panel`}>
            <h2 className={`${styles.cardTitle} gradient-text-alt`} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Sparkles size={22} className="text-cyan" />
              <span>Quick Apply</span>
            </h2>
            
            {submitted ? (
              <div className={styles.successMessage}>
                <Check size={40} style={{ margin: "0 auto 1rem" }} />
                <h3>Application Submitted!</h3>
                <p style={{ fontSize: "0.9rem", marginTop: "0.5rem", fontWeight: "normal", color: "var(--text-secondary)" }}>
                  Thank you for applying. Our HR operations team will review your profile and contact you shortly. You can also send your resume to <a href="mailto:careers@amazepms.com" style={{ textDecoration: "underline", color: "#fff" }}>careers@amazepms.com</a>.
                </p>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Full Name *</label>
                  <input 
                    type="text" 
                    required 
                    className={styles.input}
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Email Address *</label>
                  <input 
                    type="email" 
                    required 
                    className={styles.input}
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Phone Number *</label>
                  <input 
                    type="tel" 
                    required 
                    className={styles.input}
                    placeholder="9900xxxxxx"
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Target Position</label>
                  <select 
                    className={styles.select}
                    value={formData.position}
                    onChange={(e) => setFormData(prev => ({ ...prev, position: e.target.value }))}
                  >
                    {jobs.map((job, idx) => (
                      <option key={idx} value={job.title}>{job.title}</option>
                    ))}
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Years of Experience</label>
                  <input 
                    type="text" 
                    className={styles.input}
                    placeholder="e.g. 4 Years"
                    value={formData.experience}
                    onChange={(e) => setFormData(prev => ({ ...prev, experience: e.target.value }))}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Additional Message</label>
                  <textarea 
                    rows="3" 
                    className={styles.textarea}
                    placeholder="Tell us about your background..."
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  />
                </div>

                <button type="submit" className="btn btn-primary styles.submitBtn">
                  <Send size={16} />
                  <span>Submit Application</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
