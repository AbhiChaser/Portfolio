"use client";

import React from "react";
import styles from "./Footer.module.scss";
import { ArrowUp } from "lucide-react";

export const Footer: React.FC = () => {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContent}`}>
        <div className={styles.footerBrand}>
          <span className={styles.footerDot} />
          <span>ABHINAV RAJ</span>
        </div>

        <div className={styles.footerMid}>
          Designed & Engineered by Abhinav Raj &bull; 2026
        </div>

        <button
          type="button"
          className={styles.backToTop}
          onClick={handleBackToTop}
          aria-label="Back to top"
        >
          <ArrowUp size={14} />
          <span>Back to Top</span>
        </button>
      </div>
    </footer>
  );
};
