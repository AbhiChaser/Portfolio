"use client";

import React, { useState, useEffect } from "react";
import { personalData } from "@/data/personal";
import styles from "./Navbar.module.scss";
import { Menu, X, Activity, EyeOff } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Achievements", href: "#achievements" },
  { label: "Certifications", href: "#certifications" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Contact", href: "#contact" },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Detect current active section
      const sections = NAV_ITEMS.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMotion = () => {
    const next = !reducedMotion;
    setReducedMotion(next);
    if (next) {
      document.body.classList.add("reduced-motion");
    } else {
      document.body.classList.remove("reduced-motion");
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const targetId = href.substring(1);
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <>
      <header className={`${styles.navbarHeader} ${isScrolled ? styles.scrolled : ""}`}>
        <div className={`container ${styles.navContainer}`}>
          {/* Brand Logo: strictly ABHINAV RAJ */}
          <a
            href="#home"
            className={styles.brandLogo}
            onClick={(e) => handleNavClick(e, "#home")}
          >
            <span className={styles.brandDot} />
            <span>ABHINAV RAJ</span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className={styles.desktopNav} aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${
                  activeSection === item.href.substring(1) ? styles.active : ""
                }`}
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Nav Actions: Motion Toggle + Mobile Menu Button */}
          <div className={styles.navActions}>
            <button
              type="button"
              className={`${styles.motionToggle} ${reducedMotion ? styles.reduced : ""}`}
              onClick={toggleMotion}
              title="Toggle Smooth Motion / Reduced Motion"
              aria-label="Toggle motion preference"
            >
              {reducedMotion ? <EyeOff size={13} /> : <Activity size={13} />}
              <span>{reducedMotion ? "Motion: Off" : "Motion: On"}</span>
            </button>

            <button
              type="button"
              className={styles.mobileMenuBtn}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileOpen && (
        <div className={styles.mobileDrawer} role="dialog" aria-modal="true">
          <div className={styles.drawerHeader}>
            <a
              href="#home"
              className={styles.brandLogo}
              onClick={(e) => handleNavClick(e, "#home")}
            >
              <span className={styles.brandDot} />
              <span>ABHINAV RAJ</span>
            </a>
            <button
              type="button"
              className={styles.mobileMenuBtn}
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X size={22} />
            </button>
          </div>

          <div className={styles.drawerLinks}>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`${styles.drawerLink} ${
                  activeSection === item.href.substring(1) ? styles.active : ""
                }`}
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className={styles.drawerFooter}>
            <button
              type="button"
              className={`${styles.motionToggle} ${reducedMotion ? styles.reduced : ""}`}
              onClick={toggleMotion}
            >
              {reducedMotion ? <EyeOff size={13} /> : <Activity size={13} />}
              <span>{reducedMotion ? "Reduced Motion" : "Motion Active"}</span>
            </button>
            <span style={{ fontSize: "0.75rem", color: "#64748b" }}>
              {personalData.tagline}
            </span>
          </div>
        </div>
      )}
    </>
  );
};
