"use client";

import { 
  ShieldCheck, 
  Eye, 
  Award, 
  Zap, 
  Building, 
  Users, 
  Activity, 
  HeartHandshake, 
  FolderCheck,
  TrendingUp
} from "lucide-react";
import styles from "./strength.module.css";

export default function Strength() {
  const strengths = [
    {
      title: "20 Million+ Sq. Ft. Managed",
      desc: "An extensive operational baseline managing heavy square footage across commercial parks, corporate towers, residential gated communities, and public transit systems.",
      icon: <Building size={32} className={styles.cardIcon} />
    },
    {
      title: "100% In-House Capability",
      desc: "All mechanical, plumbing, electrical, guard forces, and cleaning crews are direct payroll resources, optimizing quality control and response times.",
      icon: <Users size={32} className={styles.cardIcon} />
    },
    {
      title: "Standby Crisis Personnel",
      desc: "We maintain reserve operations personnel. Any sudden client expansion or emergency absenteeism is bridged immediately by trained standby teams.",
      icon: <Zap size={32} className={styles.cardIcon} />
    },
    {
      title: "Year-Round Training Officers",
      desc: "Dedicated training schedules covering electrical safety, hospitality compliance, abseiling window cleaning, chemical dilution safety, and fire protocols.",
      icon: <FolderCheck size={32} className={styles.cardIcon} />
    },
    {
      title: "Energy & Manpower Audits",
      desc: "Our internal engineering division audits sites regularly to configure energy-saving cycles on HVAC/STP equipment and optimize workforce distributions to cut client costs.",
      icon: <Eye size={32} className={styles.cardIcon} />
    },
    {
      title: "Custom Site-Specific SOPs",
      desc: "We build tailored standard operating checklists and escalation matrix systems matching the specific architectural profile of each client facility.",
      icon: <Activity size={32} className={styles.cardIcon} />
    },
    {
      title: "EHS, Compliance & Safety Audits",
      desc: "Absolute compliance with environmental, health, and occupational safety codes. We run monthly audits and support full PF, ESI, and government liaisons.",
      icon: <ShieldCheck size={32} className={styles.cardIcon} />
    },
    {
      title: "Unrivaled Staff Welfare Focus",
      desc: "Highly rewarded personnel deliver better results. We extend ₹2 Lakh accident coverage, funeral support, rewards, and ₹1 Lakh student scholarships for employee children.",
      icon: <HeartHandshake size={32} className={styles.cardIcon} />
    }
  ];

  return (
    <div className="container">
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.subtitle}>OPERATIONAL EDGE</span>
          <h1 className={`${styles.title} gradient-text`}>Our Strengths</h1>
          <p className={styles.desc}>
            What enables Amaze PMS to manage heavy assets PAN India? Our strict Navy-veteran-led frameworks, in-house workforce, and deep compliance audits.
          </p>
        </div>

        {/* Strengths Grid */}
        <div className={styles.grid}>
          {strengths.map((str, idx) => (
            <div key={idx} className={`${styles.card} glass-panel`}>
              {str.icon}
              <h3 className={styles.cardTitle}>{str.title}</h3>
              <p className={styles.cardText}>{str.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
