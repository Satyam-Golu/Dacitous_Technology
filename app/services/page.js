"use client";

import { useState } from "react";
import { 
  Shield, 
  Sparkles, 
  Wrench, 
  Bug, 
  PhoneCall, 
  Leaf, 
  Droplet, 
  Landmark, 
  Wind, 
  Users, 
  Hammer, 
  Briefcase, 
  DollarSign, 
  Calendar, 
  Car,
  TrendingUp,
  Layout,
  UserCheck,
  Building
} from "lucide-react";
import styles from "./services.module.css";

export default function Services() {
  const [activeFilter, setActiveFilter] = useState("all");

  const servicesList = [
    {
      title: "Security Services",
      desc: "Armed & unarmed physical guards, emergency response teams, event security, and guard patrol monitoring systems designed in association with Action & Protection Security Force.",
      category: "security",
      icon: <Shield size={24} />
    },
    {
      title: "Housekeeping Services",
      desc: "Daily office sanitization, corporate janitorial schedules, industrial dust control, and eco-friendly chemical cleaning protocols tailored for high-occupancy corporate hubs.",
      category: "operations",
      icon: <Sparkles size={24} />
    },
    {
      title: "Technical Services (MEP)",
      desc: "Mechanical, Electrical, and Plumbing engineering. We manage transformers, HT/LT panels, generators, plumbing lines, centralized HVAC maintenance, and energy optimization.",
      category: "technical",
      icon: <Wrench size={24} />
    },
    {
      title: "Pest Control",
      desc: "WHO-approved eco-friendly insect, rodent, and disinfection treatments designed to keep commercial kitchens, office desks, and common corridors safe and sterile.",
      category: "operations",
      icon: <Bug size={24} />
    },
    {
      title: "Help Desk Management",
      desc: "Centralized ticketing software, support phone systems, dispatch logistics, and front-desk visitor registration to handle property complaints efficiently.",
      category: "operations",
      icon: <PhoneCall size={24} />
    },
    {
      title: "Gardening & Landscaping",
      desc: "Corporate landscaping, vertical gardening, lawn maintenance, soil diagnostics, and seasonal flora rotations to maintain lush green exterior architecture.",
      category: "operations",
      icon: <Leaf size={24} />
    },
    {
      title: "Swimming Pool Maintenance",
      desc: "PH testing, chlorination cycles, automated pump filtration monitoring, and routine tile cleaning to ensure absolute water safety and visual appeal.",
      category: "technical",
      icon: <Droplet size={24} />
    },
    {
      title: "Club House Management",
      desc: "Complete operational supervision of multi-facility residential amenities, covering event bookings, equipment auditing, gym maintenance, and guest registration.",
      category: "operations",
      icon: <Landmark size={24} />
    },
    {
      title: "Facade Cleaning",
      desc: "Specialized glass cleaning, pressure washing, high-rise abseiling operations, and external panel safety checks to preserve your property's exterior sheen.",
      category: "operations",
      icon: <Wind size={24} />
    },
    {
      title: "Tenant Management",
      desc: "Slick tenant onboarding portals, rent ledgers, compliance documentation, move-in/move-out checks, and automated notice management systems.",
      category: "technical",
      icon: <Users size={24} />
    },
    {
      title: "Home & Property Repairs",
      desc: "Slick carpentry, electrical repairs, masonry fixes, painting touches, and structural maintenance on call for residential blocks and offices.",
      category: "technical",
      icon: <Hammer size={24} />
    },
    {
      title: "Office Support Staff",
      desc: "Highly professional data entry operators, office boys, dispatch assistants, pantry staff, and administrative receptionists to support regular business functions.",
      category: "operations",
      icon: <Briefcase size={24} />
    },
    {
      title: "Payroll Management",
      desc: "Automated salary logs, state/central labor compliance tracking, EPF/ESI records, and monthly billing systems to manage contracted workforces securely.",
      category: "technical",
      icon: <DollarSign size={24} />
    },
    {
      title: "Events & Promotions",
      desc: "Corporate seminar halls operations, branding setups, calendar event layouts, vendor dispatch, and equipment renting for public displays.",
      category: "operations",
      icon: <Calendar size={24} />
    },
    {
      title: "Parking Management",
      desc: "RFID vehicle access control systems, visitor pass management, parking slot optimization, and traffic coordination in heavy commercial complexes.",
      category: "security",
      icon: <Car size={24} />
    },
    {
      title: "Revenue Opportunities",
      desc: "Optimizing community advertisement screens, parking slot monetization schemes, and rooftop solar leases to generate additional profits for landlords.",
      category: "technical",
      icon: <TrendingUp size={24} />
    }
  ];

  const servicePartners = [
    {
      title: "Amaze Property Management Solutions",
      category: "MEP & General Operations",
      desc: "General facility maintenance, MEP, STP, landscaping, and water systems operations."
    },
    {
      title: "Action & Protection Security Force",
      category: "Physical & Guard Security",
      desc: "Armed guard, escort squads, executive protection, fire prevention training, and automated check-ins."
    },
    {
      title: "Action Facility Services Pvt Ltd",
      category: "Deep Cleaning & Admin Staffing",
      desc: "Post-construction cleanup, office support staff, pantry service, and vertical facade washing."
    }
  ];

  const filteredServices = activeFilter === "all" 
    ? servicesList 
    : servicesList.filter(s => s.category === activeFilter);

  return (
    <div className="container">
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.subtitle}>OUR CAPABILITIES</span>
          <h1 className={`${styles.title} gradient-text`}>Services We Offer</h1>
          <p className={styles.desc}>
            We combine high-caliber human resources with standard operational checklists to run your commercial, residential, or industrial spaces flawlessly.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className={styles.categoryTabs}>
          <button 
            className={`${styles.tab} ${activeFilter === "all" ? styles.activeTab : ""}`}
            onClick={() => setActiveFilter("all")}
          >
            All Services
          </button>
          <button 
            className={`${styles.tab} ${activeFilter === "operations" ? styles.activeTab : ""}`}
            onClick={() => setActiveFilter("operations")}
          >
            Facility Operations
          </button>
          <button 
            className={`${styles.tab} ${activeFilter === "security" ? styles.activeTab : ""}`}
            onClick={() => setActiveFilter("security")}
          >
            Security & Parking
          </button>
          <button 
            className={`${styles.tab} ${activeFilter === "technical" ? styles.activeTab : ""}`}
            onClick={() => setActiveFilter("technical")}
          >
            Technical & Engineering (MEP)
          </button>
        </div>

        {/* Services Grid */}
        <div className={styles.grid}>
          {filteredServices.map((service, idx) => (
            <div key={idx} className={`${styles.card} glass-panel`}>
              <div className={styles.iconWrapper}>
                {service.icon}
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.desc}</p>
            </div>
          ))}
        </div>

        {/* Service Partners Section */}
        <div className={styles.partnersSection}>
          <div className={styles.partnersHeader}>
            <h2 className={`${styles.partnersTitle} gradient-text`}>Operational Partners</h2>
            <p className={styles.partnersDesc}>
              Amaze PMS functions as a centralized entity, integrating specialized services from our dedicated sister companies for seamless delivery.
            </p>
          </div>
          <div className={styles.partnersGrid}>
            {servicePartners.map((partner, idx) => (
              <div key={idx} className={`${styles.partnerCard} glass-panel`}>
                <span className={styles.partnerLabel}>{partner.category}</span>
                <h3 className={styles.partnerTitle}>{partner.title}</h3>
                <p className={styles.partnerText}>{partner.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
