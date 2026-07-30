import Link from "next/link";
import { Shield, Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`${styles.container} container`}>
        <div className={styles.grid}>
          {/* Brand Info */}
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logo}>
              <Shield className={styles.logoIcon} size={28} />
              <div className={styles.logoText}>
                <span className={styles.brandName}>AMAZE</span>
                <span className={styles.brandSub}>Property Management</span>
              </div>
            </Link>
            <p className={styles.brandDesc}>
              A solely owned subsidiary of Action Group, providing global standards of Integrated Facility Management Solutions. Trusted by 200+ clients with over 15,000+ strong workforce.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.socialLink} aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className={styles.socialLink} aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" className={styles.socialLink} aria-label="LinkedIn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>

          {/* Menu */}
          <div className={styles.linkCol}>
            <h4 className={styles.colTitle}>Menu</h4>
            <ul className={styles.links}>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/strength">Our Strength</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className={styles.linkCol}>
            <h4 className={styles.colTitle}>Quick Links</h4>
            <ul className={styles.links}>
              <li><Link href="/clients">Our Clients</Link></li>
              <li><Link href="/careers">Careers</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Presence */}
          <div className={styles.linkCol}>
            <h4 className={styles.colTitle}>Our Presence</h4>
            <ul className={styles.links}>
              <li><span className={styles.presenceItem}><ExternalLink size={12} /> Telangana</span></li>
              <li><span className={styles.presenceItem}><ExternalLink size={12} /> Andhra Pradesh</span></li>
              <li><span className={styles.presenceItem}><ExternalLink size={12} /> Karnataka</span></li>
              <li><span className={styles.presenceItem}><ExternalLink size={12} /> Tamilnadu</span></li>
              <li><span className={styles.presenceItem}><ExternalLink size={12} /> Odisha</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div className={styles.contactCol}>
            <h4 className={styles.colTitle}>Contact</h4>
            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <MapPin className={styles.contactIcon} size={36} />
                <span className={styles.contactText}>
                  4th floor, High Mark Chambers, Khajaguda X road, Cyberabad, Hyderabad-500008
                </span>
              </li>
              <li className={styles.contactItem}>
                <Phone className={styles.contactIcon} size={18} />
                <a href="tel:+919100694137" className={styles.contactText}>9100694137</a>
              </li>
              <li className={styles.contactItem}>
                <Mail className={styles.contactIcon} size={18} />
                <a href="mailto:Info@amazepms.com" className={styles.contactText}>Info@amazepms.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            Copyright © {currentYear} Amaze Property Management Solutions | All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
