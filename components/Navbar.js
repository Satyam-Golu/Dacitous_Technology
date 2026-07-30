"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Shield, Phone } from "lucide-react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Our Strength", href: "/strength" },
    { name: "Our Clients", href: "/clients" },
    { name: "Careers", href: "/careers" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ""} glass-panel`}>
      <div className={`${styles.container} container`}>
        <Link href="/" className={styles.logo}>
          <Shield className={styles.logoIcon} size={28} />
          <div className={styles.logoText}>
            <span className={styles.brandName}>AMAZE</span>
            <span className={styles.brandSub}>Property Management</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className={styles.desktopMenu}>
          <ul className={styles.navLinks}>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.name}>
                  <Link href={link.href} className={`${styles.navLink} ${isActive ? styles.active : ""}`}>
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href="tel:+919100694137" className="btn btn-primary">
            <Phone size={16} />
            <span>Call Us</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className={styles.mobileMenuBtn} onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isOpen && (
        <div className={`${styles.mobileMenu} glass-panel`}>
          <ul className={styles.mobileLinks}>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`${styles.mobileLink} ${isActive ? styles.active : ""}`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
            <li className={styles.mobileAction}>
              <Link href="tel:+919100694137" className="btn btn-primary" onClick={() => setIsOpen(false)}>
                <Phone size={16} />
                <span>Call Us</span>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
