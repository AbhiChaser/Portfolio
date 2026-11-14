"use client";

import React from "react";
import { achievementsData, Achievement } from "@/data/achievements";
import styles from "./AchievementsSection.module.scss";
import { Trophy, Award, CheckCircle2 } from "lucide-react";

export const AchievementsSection: React.FC = () => {
  return (
    <section id="achievements" className="portfolio-section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="bullet" />
            <span>Honors & Recognitions</span>
          </div>
          <h2 className="section-title">
            Competitive & <span className="gradient-highlight">Community Honors</span>
          </h2>
        </div>

        <div className={styles.achievementsGrid}>
          {achievementsData.map((item: Achievement) => (
            <div key={item.id} className={styles.achievementCard}>
              <div className={styles.cardHeader}>
                <div className={styles.iconWrapper}>
                  {item.icon === "Trophy" ? <Trophy size={24} /> : <Award size={24} />}
                </div>
                <span className={styles.badgeTag}>{item.badge}</span>
              </div>

              <h3 className={styles.achievementTitle}>{item.title}</h3>
              <div className={styles.organizationName}>
                {item.organization} • {item.year}
              </div>

              <p className={styles.summaryText}>{item.summary}</p>

              <div className={styles.detailsList}>
                {item.details.map((detail, idx) => (
                  <div key={idx} className={styles.detailRow}>
                    <CheckCircle2 size={13} color="#00e5ff" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
