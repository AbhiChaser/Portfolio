"use client";

import React from "react";
import Image from "next/image";
import { personalData } from "@/data/personal";
import styles from "./AboutSection.module.scss";
import { Brain, Sparkles, Gamepad2, Database } from "lucide-react";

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
              My engineering approach centers on disciplined curiosity: moving from fundamental mathematical foundations into applied predictive models, while simultaneously exploring real-time 3D simulation through physics and component-based game engines.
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

              <div className={styles.focusItem}>
                <Gamepad2 className={styles.focusItemIcon} size={24} />
                <h3 className={styles.focusItemTitle}>Game Engineering</h3>
                <p className={styles.focusItemDesc}>
                  Interactive 3D prototypes in Unity and C#, finite state machine AI, and environmental lighting.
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
