"use client";

import { useState } from "react";
import { Search, Building2, Landmark, ShieldCheck } from "lucide-react";
import styles from "./clients.module.css";

export default function Clients() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Segments" },
    { id: "it", name: "Commercial & IT Parks" },
    { id: "residential", name: "Residential Communities" },
    { id: "retail", name: "Malls & Retail Stores" },
    { id: "hospital", name: "Hospitals & Clinics" },
    { id: "warehouse", name: "Warehouses" },
    { id: "edu", name: "Educational Institutions" },
    { id: "pharma", name: "Manufacturing & Pharma" }
  ];

  const clientList = [
    // Commercial & IT Parks
    { name: "Sohini Tech Park", category: "it", location: "Hyderabad" },
    { name: "BSR Tech Park", category: "it", location: "Hyderabad" },
    { name: "Divyasree NSL (Orion Campus)", category: "it", location: "Hyderabad" },
    { name: "Kapil Towers", category: "it", location: "Hyderabad" },
    { name: "Astra Towers", category: "it", location: "Hyderabad" },
    { name: "Lanco IT", category: "it", location: "Hyderabad" },
    { name: "Rajapushpa Summit", category: "it", location: "Hyderabad" },
    { name: "Cyperoptics", category: "it", location: "Hyderabad" },
    { name: "IVY Infotech", category: "it", location: "Hyderabad" },
    { name: "L&T Metro Stations", category: "it", location: "South India" },
    { name: "Purva Summit", category: "it", location: "Hyderabad" },
    { name: "Kapil Business Park", category: "it", location: "Hyderabad" },
    { name: "I Labs", category: "it", location: "Hyderabad" },
    { name: "Sattva Knowledge Park", category: "it", location: "Hyderabad" },
    { name: "Tech Mahindra", category: "it", location: "Hyderabad" },
    { name: "T Hub", category: "it", location: "Hyderabad" },
    { name: "Tech Ridge", category: "it", location: "Hyderabad" },
    { name: "Cyber Towers", category: "it", location: "Hyderabad" },
    { name: "Aurobindo Galaxy", category: "it", location: "Hyderabad" },
    { name: "Kapil Kavuri Hub", category: "it", location: "Hyderabad" },
    { name: "Sitel India Pvt Ltd", category: "it", location: "Hyderabad" },
    { name: "Jocota", category: "it", location: "Hyderabad" },
    { name: "Moschip", category: "it", location: "Hyderabad" },
    { name: "Smart Drive", category: "it", location: "Hyderabad" },
    { name: "I Sprout", category: "it", location: "Hyderabad" },

    // Residential Communities
    { name: "Golf Edge Residences", category: "residential", location: "Hyderabad" },
    { name: "Aparna Silver Oak", category: "residential", location: "Hyderabad" },
    { name: "Mahindra Ashvitha", category: "residential", location: "Hyderabad" },
    { name: "Golf View", category: "residential", location: "Hyderabad" },
    { name: "Ramky Towers", category: "residential", location: "Hyderabad" },
    { name: "Rajapushpa Imperia", category: "residential", location: "Hyderabad" },
    { name: "Lanco Hills", category: "residential", location: "Hyderabad" },
    { name: "Rajapushpa Provincia", category: "residential", location: "Hyderabad" },
    { name: "Krinss Villas", category: "residential", location: "Hyderabad" },
    { name: "Hill County", category: "residential", location: "Hyderabad" },
    { name: "Rajapushpa Greendale", category: "residential", location: "Hyderabad" },
    { name: "Jains Balaji", category: "residential", location: "Hyderabad" },
    { name: "Kalpatharu Residency", category: "residential", location: "Hyderabad" },
    { name: "Sri Sai Ram Towers", category: "residential", location: "Hyderabad" },
    { name: "The Botanika", category: "residential", location: "Hyderabad" },
    { name: "My Home Mangla", category: "residential", location: "Hyderabad" },
    { name: "Rainbow Vista", category: "residential", location: "Hyderabad" },
    { name: "North Star Villas", category: "residential", location: "Hyderabad" },
    { name: "Rajapushpa Regalia", category: "residential", location: "Hyderabad" },
    { name: "Rajapushpa Atria", category: "residential", location: "Hyderabad" },
    { name: "Manjeera Diamond Tower", category: "residential", location: "Hyderabad" },
    { name: "L&T Serene County", category: "residential", location: "Hyderabad" },
    { name: "Aparna Hill Park Sarovar", category: "residential", location: "Hyderabad" },
    { name: "My Home Avatar", category: "residential", location: "Hyderabad" },
    { name: "Rajapushpa Eterna", category: "residential", location: "Hyderabad" },
    { name: "Hill Ridge Villas", category: "residential", location: "Hyderabad" },
    { name: "Aditya Empress", category: "residential", location: "Hyderabad" },
    { name: "Prajay Megapolis", category: "residential", location: "Hyderabad" },

    // Malls & Retail Stores
    { name: "Nexus Mall", category: "retail", location: "Hyderabad" },
    { name: "Marina Mall", category: "retail", location: "Chennai" },
    { name: "Phoenix Market City", category: "retail", location: "South India" },
    { name: "GMS Mall", category: "retail", location: "Hyderabad" },
    { name: "Lulu Mall", category: "retail", location: "South India" },
    { name: "DSL Mall", category: "retail", location: "Hyderabad" },
    { name: "L&T Mall – Punjagutta", category: "retail", location: "Hyderabad" },
    { name: "L&T Mall – Hitech City", category: "retail", location: "Hyderabad" },
    { name: "L&T Mall – Musarambagh", category: "retail", location: "Hyderabad" },
    { name: "Max Stores", category: "retail", location: "Multiple Sites" },
    { name: "Time Zone", category: "retail", location: "Multiple Sites" },
    { name: "Lifestyle Stores", category: "retail", location: "Multiple Sites" },

    // Hospitals
    { name: "Rainbow Hospitals", category: "hospital", location: "Multiple Sites" },
    { name: "Oliva Clinics", category: "hospital", location: "Multiple Sites" },
    { name: "Star Health", category: "hospital", location: "Multiple Sites" },

    // Warehouses
    { name: "Max Warehouse", category: "warehouse", location: "South India" },
    { name: "Lifestyle Warehouse", category: "warehouse", location: "South India" },
    { name: "Reliance Industries (RIL) Warehouse", category: "warehouse", location: "South India" },
    { name: "Metro Cash & Carry", category: "warehouse", location: "South India" },
    { name: "UB Beer Warehouse", category: "warehouse", location: "South India" },
    { name: "Emirates Logistics", category: "warehouse", location: "South India" },
    { name: "Nippon Express", category: "warehouse", location: "South India" },
    { name: "ITC Warehouse", category: "warehouse", location: "South India" },

    // Educational Institutions
    { name: "Institute of Public Enterprise (IPE)", category: "edu", location: "Hyderabad" },
    { name: "NICMAR University", category: "edu", location: "Hyderabad" },
    { name: "NALSAR University of Law", category: "edu", location: "Hyderabad" },
    { name: "EFL University", category: "edu", location: "Hyderabad" },
    { name: "Administrative Staff College of India (ASCI)", category: "edu", location: "Hyderabad" },
    { name: "Aga Khan Academy", category: "edu", location: "Hyderabad" },
    { name: "KL University", category: "edu", location: "South India" },
    { name: "Delhi Public School (DPS)", category: "edu", location: "Multiple Sites" },
    { name: "Mahindra University", category: "edu", location: "Hyderabad" },
    { name: "Analog IAS Academy", category: "edu", location: "Hyderabad" },

    // Manufacturing & Pharma
    { name: "Vidur Pharma", category: "pharma", location: "Hyderabad" },
    { name: "Srivar Pharma", category: "pharma", location: "Hyderabad" },
    { name: "MSN Laboratories", category: "pharma", location: "Multiple Sites" },
    { name: "Renew Power Projects", category: "pharma", location: "Multiple Sites" },
    { name: "Astra Microwave Products", category: "pharma", location: "Hyderabad" },
    { name: "UB Beer Brewery", category: "pharma", location: "South India" },
    { name: "BMM Ispat Ltd", category: "pharma", location: "Karnataka" },
    { name: "VRKP Steels Ltd", category: "pharma", location: "Karnataka" },
    { name: "Pokarna Quartz", category: "pharma", location: "Hyderabad" },
    { name: "MSPL Limited", category: "pharma", location: "Karnataka" },
    { name: "RMIL Limited", category: "pharma", location: "South India" }
  ];

  // Pie chart segment distribution
  const chartSegments = [
    { name: "Residential Communities", percent: "33.4%", color: "#3b82f6" },
    { name: "Commercial & IT Parks", percent: "25.3%", color: "#6366f1" },
    { name: "Corporate Offices", percent: "12.1%", color: "#06b6d4" },
    { name: "Educational Institutions", percent: "8.1%", color: "#a855f7" },
    { name: "Malls & Retail Stores", percent: "8.1%", color: "#e11d48" },
    { name: "Manufacturing Units", percent: "5.1%", color: "#f59e0b" },
    { name: "Others & Warehouses", percent: "7.9%", color: "#10b981" }
  ];

  // Filters logic
  const filteredClients = clientList.filter(client => {
    const matchesSearch = client.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          client.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "all" || client.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container">
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.subtitle}>VALUED PARTNERS</span>
          <h1 className={`${styles.title} gradient-text`}>Our Clients</h1>
          <p className={styles.desc}>
            Trusted by over 200+ major IT parks, luxury residential communities, educational campuses, and corporate houses across India.
          </p>
        </div>

        {/* Dashboard Analytics & Interactive Chart */}
        <div className={styles.distributionGrid}>
          <div className={`${styles.chartCard} glass-panel`}>
            <h3 className={`${styles.chartTitle} gradient-text-alt`}>Portfolio Asset Distribution</h3>
            <div className={styles.pieChartWrap}>
              {/* Simulated Premium SVG Pie Chart */}
              <svg width="200" height="200" className={styles.svgPie}>
                {/* Residential (33.4%) */}
                <circle r="70" cx="100" cy="100" fill="transparent"
                  stroke="#3b82f6" strokeWidth="24" strokeDasharray="147 440" />
                {/* IT Parks (25.3%) */}
                <circle r="70" cx="100" cy="100" fill="transparent"
                  stroke="#6366f1" strokeWidth="24" strokeDasharray="111 440" strokeDashoffset="-147" />
                {/* Offices (12.1%) */}
                <circle r="70" cx="100" cy="100" fill="transparent"
                  stroke="#06b6d4" strokeWidth="24" strokeDasharray="53 440" strokeDashoffset="-258" />
                {/* Educational (8.1%) */}
                <circle r="70" cx="100" cy="100" fill="transparent"
                  stroke="#a855f7" strokeWidth="24" strokeDasharray="36 440" strokeDashoffset="-311" />
                {/* Malls & Retail (8.1%) */}
                <circle r="70" cx="100" cy="100" fill="transparent"
                  stroke="#e11d48" strokeWidth="24" strokeDasharray="36 440" strokeDashoffset="-347" />
                {/* Manufacturing (5.1%) */}
                <circle r="70" cx="100" cy="100" fill="transparent"
                  stroke="#f59e0b" strokeWidth="24" strokeDasharray="22 440" strokeDashoffset="-383" />
                {/* Others (7.9%) */}
                <circle r="70" cx="100" cy="100" fill="transparent"
                  stroke="#10b981" strokeWidth="24" strokeDasharray="35 440" strokeDashoffset="-405" />
              </svg>
              
              <div className={styles.chartLegend}>
                {chartSegments.map((seg, idx) => (
                  <div key={idx} className={styles.legendItem}>
                    <div className={styles.legendColorBox}>
                      <div className={styles.colorDot} style={{ backgroundColor: seg.color }} />
                      <span>{seg.name}</span>
                    </div>
                    <span className={styles.legendPercent}>{seg.percent}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <h3 style={{ fontSize: "1.75rem", fontWeight: "800" }} className="gradient-text">Operational Footprint</h3>
            <p style={{ color: "var(--text-secondary)", lineHeight: "1.6" }}>
              Our portfolio comprises complex high-occupancy sites requiring absolute service availability. We ensure uninterrupted operations, high SLA compliance, and direct security monitoring in all client properties.
            </p>
            <div style={{ padding: "1.25rem", borderLeft: "3px solid var(--accent-primary)", background: "rgba(255,255,255,0.01)" }}>
              <strong style={{ display: "block", marginBottom: "0.25rem" }}>Direct Navy-Vet Supervision</strong>
              <span style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                Founder-level checks on major sites in Hyderabad and Cyberabad to maintain rigorous facility operations standards.
              </span>
            </div>
          </div>
        </div>

        {/* Search and Category Filters */}
        <div className={styles.controls}>
          <div className={styles.searchBar}>
            <Search className={styles.searchIcon} size={20} />
            <input 
              type="text" 
              placeholder="Search by client name or location..." 
              className={styles.searchInput}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className={styles.filterTabs}>
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`${styles.tab} ${activeCategory === cat.id ? styles.activeTab : ""}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Clients Cards Grid */}
        <div className={styles.clientCardsGrid}>
          {filteredClients.length > 0 ? (
            filteredClients.map((client, idx) => (
              <div key={idx} className={styles.clientCard}>
                <span className={styles.clientCategory}>
                  {categories.find(c => c.id === client.category)?.name.replace(" Communities", "").replace(" Institutions", "")}
                </span>
                <h4 className={styles.clientName}>{client.name}</h4>
                <span className={styles.clientLocation}>{client.location}</span>
              </div>
            ))
          ) : (
            <div className={styles.emptyState}>
              <p>No clients found matching your query or selected segment.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
