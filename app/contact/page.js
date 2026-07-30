"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Send, Check } from "lucide-react";
import styles from "./contact.module.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "PMS Services",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const services = [
    "PMS Services",
    "MEP Services",
    "House Keeping Services",
    "Security Services",
    "Gardening Services",
    "Deep Cleaning Services",
    "Maid Cleaning Services",
    "Facade Services",
    "Project Cleaning Services",
    "Pest Control Services",
    "Office Support Services"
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
          service: "PMS Services",
          message: ""
        });
      }, 5000);
    }
  };

  return (
    <div className="container">
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.subtitle}>GET IN TOUCH</span>
          <h1 className={`${styles.title} gradient-text`}>Contact Us</h1>
          <p className={styles.desc}>
            Ready to optimize your property operations? Send an inquiry or call our office to schedule a service audit.
          </p>
        </div>

        <div className={styles.contactLayout}>
          {/* Info cards stack */}
          <div className={styles.infoStack}>
            <div className={`${styles.infoCard} glass-panel`}>
              <div className={styles.iconWrapper}>
                <MapPin size={24} />
              </div>
              <div className={styles.infoDetails}>
                <h3 className={styles.infoTitle}>Office Location</h3>
                <p className={styles.infoText}>
                  4th floor, High Mark Chambers, Khajaguda X road, Cyberabad, Hyderabad-500008
                </p>
              </div>
            </div>

            <div className={`${styles.infoCard} glass-panel`}>
              <div className={styles.iconWrapper}>
                <Phone size={24} />
              </div>
              <div className={styles.infoDetails}>
                <h3 className={styles.infoTitle}>Call Hotline</h3>
                <p className={styles.infoText}>
                  Corporate Support: <a href="tel:+919100694137" className={styles.link}>9100694137</a>
                </p>
              </div>
            </div>

            <div className={`${styles.infoCard} glass-panel`}>
              <div className={styles.iconWrapper}>
                <Mail size={24} />
              </div>
              <div className={styles.infoDetails}>
                <h3 className={styles.infoTitle}>Email Correspondence</h3>
                <p className={styles.infoText}>
                  General: <a href="mailto:info@amazepms.com" className={styles.link}>info@amazepms.com</a> <br />
                  Careers: <a href="mailto:careers@amazepms.com" className={styles.link}>careers@amazepms.com</a>
                </p>
              </div>
            </div>
          </div>

          {/* Form card */}
          <div className={`${styles.formCard} glass-panel`}>
            <h2 className={`${styles.formTitle} gradient-text-alt`}>Send an Inquiry</h2>
            
            {submitted ? (
              <div className={styles.successMessage}>
                <Check size={40} style={{ margin: "0 auto 1rem" }} />
                <h3>Inquiry Submitted!</h3>
                <p style={{ fontSize: "0.9rem", marginTop: "0.5rem", fontWeight: "normal", color: "var(--text-secondary)" }}>
                  Thank you for contacting us. A property manager from Action Group will review your request and reach out to you within 24 hours.
                </p>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formGrid}>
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
                    <label className={styles.label}>Phone Number *</label>
                    <input 
                      type="tel" 
                      required 
                      className={styles.input}
                      placeholder="9908xxxxxx"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    />
                  </div>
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
                  <label className={styles.label}>Service Required</label>
                  <select 
                    className={styles.select}
                    value={formData.service}
                    onChange={(e) => setFormData(prev => ({ ...prev, service: e.target.value }))}
                  >
                    {services.map((srv, idx) => (
                      <option key={idx} value={srv}>{srv}</option>
                    ))}
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Message Details</label>
                  <textarea 
                    rows="4" 
                    required
                    className={styles.textarea}
                    placeholder="Provide details about your property size and scope..."
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  />
                </div>

                <button type="submit" className="btn btn-primary styles.submitBtn">
                  <Send size={16} />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Map embedding */}
        <div className={styles.mapContainer}>
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15227.089236175381!2d78.3813119!3d17.4227113!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93e7400a98af%3A0xb86a441596737d73!2sAMAZE%20Property%20Management%20Solutions%20Pvt.%20Ltd!5e0!3m2!1sen!2sin!4v1701162456699!5m2!1sen!2sin"
            className={styles.mapIframe}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Amaze PMS Cyberabad Office Map"
          />
        </div>
      </div>
    </div>
  );
}
