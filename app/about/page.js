"use client";

import { 
  CheckCircle2, 
  Target, 
  Eye, 
  Award, 
  Building, 
  Briefcase, 
  GraduationCap, 
  Heart, 
  ShoppingBag, 
  Hotel, 
  ShieldCheck, 
  Compass,
  FileText
} from "lucide-react";
import styles from "./about.module.css";

export default function About() {
  const segments = [
    { name: "Commercial & IT Parks", icon: <Building size={24} /> },
    { name: "Corporate Offices", icon: <Briefcase size={24} /> },
    { name: "Educational Institutions", icon: <GraduationCap size={24} /> },
    { name: "Residential Communities", icon: <Compass size={24} /> },
    { name: "Hotels & Hospitals", icon: <Hotel size={24} /> },
    { name: "Manufacturing & Industries", icon: <ShieldCheck size={24} /> },
    { name: "Malls & Retail Stores", icon: <ShoppingBag size={24} /> },
    { name: "Infrastructure & Logistics", icon: <FileText size={24} /> },
  ];

  return (
    <div className="container">
      <div className={styles.container}>
        {/* Title Section */}
        <div className={styles.titleSection}>
          <span className={styles.subtitle}>WHO WE ARE</span>
          <h1 className={`${styles.mainTitle} gradient-text`}>Our Journey & Core Philosophy</h1>
          <p className={styles.introText}>
            Delivering trust, safety, and operations since 2001. We manage property assets with integrity, combining human dedication with engineering accuracy.
          </p>
        </div>

        {/* Story Section */}
        <div className={`${styles.aboutCard} glass-panel`}>
          <div className={styles.aboutGrid}>
            <div className={styles.aboutContent}>
              <h2 className={`${styles.historyTitle} gradient-text-alt`}>About Amaze PMS</h2>
              <p className={styles.historyText}>
                Amaze PMS Pvt Ltd (AMAZE) is a Property Management division of the ACTION GROUP of Companies founded in the year 2001 by <strong>Mr. Subhani Abdul</strong>, a veteran from the Indian Navy, a Certified Security Practitioner, and a renowned name in the Service Industry.
              </p>
              <p className={styles.historyText}>
                Headquartered in Cyberabad, Hyderabad (Telangana), Amaze provides Property Management Solutions PAN INDIA, partnering with leading clientele with a workforce of 15,000+ professionals. We offer comprehensive, integrated solutions including security, housekeeping, MEP, landscaping, parking, and custom deep sanitization.
              </p>
              <ul className={styles.highlightList}>
                <li className={styles.highlightItem}>
                  <CheckCircle2 className={styles.checkIcon} size={20} />
                  <span>Strong 15,000+ Workforce</span>
                </li>
                <li className={styles.highlightItem}>
                  <CheckCircle2 className={styles.checkIcon} size={20} />
                  <span>200+ Corporate Valued Partners</span>
                </li>
                <li className={styles.highlightItem}>
                  <CheckCircle2 className={styles.checkIcon} size={20} />
                  <span>Presence Across South India & Odisha</span>
                </li>
              </ul>
            </div>

            <div className={styles.founderBox}>
              <p className={styles.founderQuote}>
                &ldquo;Our ethos stems from the military discipline of the Navy—punctuality, absolute trust, and rigorous systems. Property management is not just a cleaning service; it is the infrastructure foundation that sustains business continuity.&rdquo;
              </p>
              <h4 className={styles.founderName}>Mr. Subhani Abdul</h4>
              <p className={styles.founderTitle}>Founder & MD, Indian Navy Vet & Certified Security Practitioner</p>
            </div>
          </div>
        </div>

        {/* Mission Vision Values Grid */}
        <div className={styles.mvvGrid}>
          <div className={`${styles.mvvCard} glass-panel`}>
            <Target className={styles.mvvIcon} size={40} />
            <h3 className={styles.mvvTitle}>Our Mission</h3>
            <p className={styles.mvvText}>
              To be the premier provider of facility management solutions in India. We commit to delivering exceptional service quality that exceeds expectations, leveraging technology, sustainable operations, and employee welfare.
            </p>
          </div>

          <div className={`${styles.mvvCard} glass-panel`}>
            <Eye className={styles.mvvIcon} size={40} />
            <h3 className={styles.mvvTitle}>Our Vision</h3>
            <p className={styles.mvvText}>
              To transform the property operations sector by establishing new benchmarks of sustainability and workforce welfare, driving a self-reliant India (&ldquo;Atmanirbhar Bharat&rdquo;) through dedicated services.
            </p>
          </div>

          <div className={`${styles.mvvCard} glass-panel`}>
            <Award className={styles.mvvIcon} size={40} />
            <h3 className={styles.mvvTitle}>Our Core Values</h3>
            <p className={styles.mvvText}>
              Respect, Integrity, Service Excellence, Environmental Sustainability, and Customer Focus. We conduct our business with ethical absolute standards, ensuring safety, optimization, and value.
            </p>
          </div>
        </div>

        {/* Segments We Cater To */}
        <div className={styles.segmentsSection}>
          <h2 className={`${styles.segmentsTitle} gradient-text`}>Segments We Cater To</h2>
          <div className={styles.segmentsGrid}>
            {segments.map((segment, idx) => (
              <div key={idx} className={styles.segmentCard}>
                <div className={styles.segmentIcon}>
                  {segment.icon}
                </div>
                <h4 className={styles.segmentName}>{segment.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
