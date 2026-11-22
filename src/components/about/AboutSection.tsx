"use client";

import React from "react";
import Image from "next/image";
import { personalData } from "@/data/personal";
import styles from "./AboutSection.module.scss";
import { Brain, Sparkles, Gamepad2, Database, ExternalLink } from "lucide-react";

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="portfolio-section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="bullet" />
            <span>Profile & Mindset</span>
          </div>
          <h2 className="section-title">
            The Person <span className="gradient-highlight">Behind the Code</span>
          </h2>
        </div>

        <div className={styles.aboutGrid}>
          {/* Portrait Showcase with Glass Backdrop */}
          <div className={styles.portraitCard}>
            <div className={styles.portraitInner}>
              <Image
                src={personalData.portrait}
                alt="Abhinav Raj"
                width={600}
                height={750}
                className={styles.portraitImg}
              />
              <div className={styles.portraitBadges}>
                <div>
                  <div className={styles.badgeTitle}>Undergraduate</div>
                  <div className={styles.badgeSub}>B.Tech IT — First Year</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div className={styles.badgeTitle}>Institution</div>
                  <div className={styles.badgeSub}>Bharati Vidyapeeth, Pune</div>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Content */}
          <div className={styles.aboutContent}>
            {/* Exactly as requested in prompt */}
            <blockquote className={styles.editorialQuote}>
              &ldquo;{personalData.fullBio}&rdquo;
            </blockquote>

            <p style={{ color: "#94a3b8", fontSize: "1rem", lineHeight: "1.7", marginBottom: "1.5rem" }}>
              My engineering approach centers on disciplined curiosity: moving from fundamental mathematical foundations into applied predictive models, while simultaneously creating immersive 3D interactive experiences through my game studio, ARGA.
            </p>

            <div className={styles.focusGrid}>
              <div className={styles.focusItem}>
                <Brain className={styles.focusItemIcon} size={24} />
                <h3 className={styles.focusItemTitle}>Machine Learning</h3>
                <p className={styles.focusItemDesc}>
                  Supervised regression & classification pipelines, feature engineering, and cross-validation metrics.
                </p>
              </div>

              <div className={styles.focusItem}>
                <Sparkles className={styles.focusItemIcon} size={24} />
                <h3 className={styles.focusItemTitle}>Deep Learning</h3>
                <p className={styles.focusItemDesc}>
                  Exploration of neural architectures (ANN, CNN, RNN, Transformers) and tensor operations.
                </p>
              </div>

              <div className={`${styles.focusItem} ${styles.studioFocusItem}`}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <Gamepad2 className={styles.focusItemIcon} size={24} />
                  <a
                    href="https://arga-studios.netlify.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.studioLinkBtn}
                    title="Visit ARGA Studios"
                  >
                    <span>Visit Studio</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
                <h3 className={styles.focusItemTitle}>Game Studio ARGA</h3>
                <p className={styles.focusItemDesc}>
                  Independent game development initiative building immersive 3D gameplay experiences, dark fantasy environments, and autonomous enemy AI.
                </p>
              </div>

              <div className={styles.focusItem}>
                <Database className={styles.focusItemIcon} size={24} />
                <h3 className={styles.focusItemTitle}>Data Foundations</h3>
                <p className={styles.focusItemDesc}>
                  Scientific Python stack (Pandas, NumPy, Matplotlib, Seaborn) for high-fidelity data wrangling.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
