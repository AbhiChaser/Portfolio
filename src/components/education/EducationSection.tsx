"use client";

import React from "react";
import { educationData } from "@/data/education";
import styles from "./EducationSection.module.scss";
import { GraduationCap, BookOpen, Check } from "lucide-react";

export const EducationSection: React.FC = () => {
  const item = educationData[0];

  return (
    <section id="education" className="portfolio-section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="bullet" />
            <span>Academic Background</span>
          </div>
          <h2 className="section-title">
            Higher <span className="gradient-highlight">Education</span>
          </h2>
        </div>

        <div className={styles.educationContainer}>
          <div className={styles.timelineCard}>
            <div className={styles.cardTop}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                  <GraduationCap size={22} color="#00e5ff" />
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                    {item.location}
                  </span>
                </div>
                <h3 className={styles.institutionName}>{item.institution}</h3>
                <p className={styles.degreeTitle}>{item.degree}</p>
              </div>

              <div className={styles.periodBadge}>
                <strong>{item.period}</strong>
                <span className={styles.yearTag}>{item.yearStatus}</span>
              </div>
            </div>

            <p className={styles.overviewText}>{item.overview}</p>

            <div className={styles.courseworkSection}>
              <div className={styles.courseworkHeading}>
                <BookOpen size={16} color="#00e5ff" />
                <span>Foundational Curriculum & Technical Focus</span>
              </div>
              <div className={styles.courseworkGrid}>
                {item.courseworkOrFocus.map((course, idx) => (
                  <div key={idx} className={styles.courseworkItem}>
                    <Check size={14} color="#00e5ff" style={{ flexShrink: 0 }} />
                    <span>{course}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
