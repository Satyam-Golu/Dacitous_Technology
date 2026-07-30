"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { 
  Shield, 
  ArrowRight, 
  CheckCircle2, 
  Building2, 
  Users, 
  Zap, 
  TrendingUp, 
  FileText, 
  Activity, 
  Calendar,
  Layers,
  Lock,
  Wrench,
  Phone
} from "lucide-react";
import styles from "./page.module.css";

export default function Home() {
  const [chartHeights, setChartHeights] = useState([30, 45, 35, 60, 50, 75, 90, 80]);

  // Animate the simulated dashboard chart bar heights periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setChartHeights(prev => prev.map(() => Math.floor(Math.random() * 60) + 30));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { num: "15K+", label: "Workforce Strength", desc: "Trained professionals PAN India" },
    { num: "200+", label: "Corporate Clients", desc: "Partnering with leading brands" },
    { num: "20M+", label: "Sq. Ft. Managed", desc: "Across diverse portfolios" },
    { num: "5+", label: "States Covered", desc: "Expanding operational footprint" },
  ];

  const benefits = [
    {
      title: "100% In-house Services",
      desc: "Unlike other agencies, we do not subcontract. All security, MEP, housekeeping, and gardening staff are direct employees, ensuring top accountability."
    },
    {
      title: " Standby Backup Staff",
      desc: "We maintain a dedicated reserve workforce pool. In case of emergency or absenteeism, backup personnel are deployed immediately without delay."
    },
    {
      title: "Site Optimization Audits",
      desc: "Our technical teams perform monthly energy and workforce audits. We find power-saving measures and optimize staff to help reduce your operational costs."
    },
    {
      title: "Rigorous Training Calendars",
      desc: "Every employee undergoes periodic training on modern equipment, hospitality, SOP compliance, and fire safety managed by our dedicated training officers."
    },
    {
      title: "Unmatched Staff Welfare",
      desc: "We prioritize our staff with direct employee benefits, including up to ₹2 Lakh insurance coverage, performance rewards, and educational support scholarships."
    }
  ];

  const partners = [
    {
      title: "Amaze Property Management Solutions",
      desc: "Our core arm specializing in comprehensive Facility Management, Mechanical-Electrical-Plumbing (MEP) installations, STP & WTP maintenance, and landscaping services.",
      badge: "Integrated PMS & MEP",
      icon: <Building2 className={styles.partnerIcon} size={24} />
    },
    {
      title: "Action & Protection Security Force",
      desc: "A premium security agency founded by Mr. Subhani Abdul (Indian Navy Vet) providing physical guards, fire training, escort squads, and event safety protocols.",
      badge: "Guard & Escort Force",
      icon: <Lock className={styles.partnerIcon} size={24} />
    },
    {
      title: "Action Facility Services",
      desc: "Specialized deep cleaning and corporate staffing provider, catering to project-based post-construction cleanup, office support assistants, and custom home sanitization.",
      badge: "Deep Clean & Staffing",
      icon: <Users className={styles.partnerIcon} size={24} />
    }
  ];

  const clientBrands = [
    "RELIANCE IND.", "TATA GROUP", "INFOSYS", "HDFC BANK", "ITC HOTELS", 
    "LARSEN & TOUBRO", "GMR GROUP", "COGNIZANT", "AMAZON OFFICES", "WIPRO"
  ];

  return (
    <div className={styles.main}>
      {/* Decorative Glows */}
      <div className={`${styles.glow1} glow-bg`} />
      <div className={`${styles.glow2} glow-bg`} />

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={`${styles.heroContainer} container`}>
          <div className={styles.heroContent}>
            <div className={styles.badge}>
              <Zap size={14} />
              <span>Redesigning Facility Operations</span>
            </div>
            <h1 className={`${styles.heroTitle} gradient-text`}>
              Integrated Facility <br />
              Management, Redefined.
            </h1>
            <p className={styles.heroDesc}>
              A premium Property Management division of Action Group. We deploy over 15,000+ trained professionals across South India, offering global standards of security, housekeeping, and MEP engineering solutions.
            </p>
            <div className={styles.heroActions}>
              <Link href="/contact" className="btn btn-primary">
                <span>Partner With Us</span>
                <ArrowRight size={16} />
              </Link>
              <Link href="/services" className="btn btn-secondary">
                <span>Explore Services</span>
              </Link>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={`${styles.dashboardMock} glass-panel`}>
              <div className={styles.mockHeader}>
                <div className={styles.mockTitle}>Operations Hub</div>
                <div className={styles.mockStatus}>
                  <div className={styles.statusDot} />
                  <span>LIVE TRACKING</span>
                </div>
              </div>
              <div className={styles.mockGrid}>
                <div className={styles.mockCard}>
                  <span className={styles.mockLabel}>Active Personnel</span>
                  <span className={styles.mockVal}>15,240</span>
                </div>
                <div className={styles.mockCard}>
                  <span className={styles.mockLabel}>SLA Compliance</span>
                  <span className={styles.mockVal}>99.8%</span>
                </div>
              </div>
              <div className={styles.mockCard}>
                <span className={styles.mockLabel}>Operational Load (Sq.Ft.)</span>
                <div className={styles.mockChart}>
                  {chartHeights.map((height, i) => (
                    <div 
                      key={i} 
                      className={`${styles.chartBar} ${i === 6 ? styles.chartBarActive : ""}`} 
                      style={{ height: `${height}%` }} 
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Brand Scroller */}
      <section className={styles.partners}>
        <h2 className={styles.partnersTitle}>Trusted by Valued Partners Across India</h2>
        <div className="scroll-track">
          {/* Double the array elements to construct a seamless infinite scroll loop */}
          {[...clientBrands, ...clientBrands].map((brand, idx) => (
            <div key={idx} className={styles.logoItem}>
              {brand}
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.statsSection}>
        <div className="container">
          <div className={styles.statsGrid}>
            {stats.map((stat, idx) => (
              <div key={idx} className={`${styles.statCard} glass-panel`}>
                <h3 className={`${styles.statNum} gradient-text`}>{stat.num}</h3>
                <p className={styles.statLabel}>{stat.label}</p>
                <p className={styles.statDesc}>{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className={styles.benefits}>
        <div className={`${styles.benefitsContainer} container`}>
          <div className={styles.benefitsVisual}>
            <div className={`${styles.benefitsCard} glass-panel`}>
              <span className={styles.benefitsBadge}>THE AMAZE STANDARD</span>
              <h3 className={styles.benefitsTitle}>How We Deliver Exceptional Operational Excellence</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: "1.6" }}>
                Property management is not just about staffing—it’s about systems, training, regular audits, and valuing the employees who represent your brand on-site every day.
              </p>
              <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
                <Link href="/about" className="btn btn-secondary" style={{ width: "100%" }}>
                  <span>Read Our Philosophy</span>
                </Link>
              </div>
            </div>
          </div>

          <div>
            <ul className={styles.benefitsList}>
              {benefits.map((benefit, idx) => (
                <li key={idx} className={styles.benefitItem}>
                  <CheckCircle2 className={styles.checkIcon} size={28} />
                  <div className={styles.benefitTextContainer}>
                    <h4 className={styles.benefitItemTitle}>{benefit.title}</h4>
                    <p className={styles.benefitItemDesc}>{benefit.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Service Partners Section */}
      <section className={styles.partnersHub}>
        <div className="container">
          <div className={styles.hubHeader}>
            <h2 className={`${styles.hubTitle} gradient-text`}>Our Group Partnerships</h2>
            <p className={styles.hubDesc}>
              Amaze is built on powerful synergy. Through our dedicated sister concerns, we deliver comprehensive, all-inclusive property solutions without external dependencies.
            </p>
          </div>
          <div className={styles.partnersGrid}>
            {partners.map((partner, idx) => (
              <div key={idx} className={`${styles.partnerCard} glass-panel`}>
                <div className={styles.partnerIconWrap}>
                  {partner.icon}
                </div>
                <span className={styles.partnerBadge}>{partner.badge}</span>
                <h3 className={styles.partnerTitle}>{partner.title}</h3>
                <p className={styles.partnerText}>{partner.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={`${styles.ctaBox} container`}>
          <div className={styles.ctaText}>
            <h2 className={styles.ctaTitle}>Ready to Upgrade Your Facility Management?</h2>
            <p className={styles.ctaDesc}>Get in touch today to schedule a site audit or consult with our property specialists.</p>
          </div>
          <div className={styles.ctaButtons}>
            <Link href="/contact" className="btn btn-primary">
              <span>Contact Us</span>
            </Link>
            <Link href="tel:+919100694137" className="btn btn-secondary">
              <Phone size={16} />
              <span>Call 9100694137</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
