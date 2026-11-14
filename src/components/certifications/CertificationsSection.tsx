"use client";

import React from "react";
import { certificationsData, Certification } from "@/data/certifications";
import styles from "./CertificationsSection.module.scss";
import { ShieldCheck } from "lucide-react";

export const CertificationsSection: React.FC = () => {
  return (
    <section id="certifications" className="portfolio-section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="bullet" />
            <span>Verified Knowledge</span>
          </div>
          <h2 className="section-title">
            Certifications & <span className="gradient-highlight">Credentials</span>
          </h2>
          <p className="section-subtitle">
            Industry assessments and society memberships validating foundational algorithms, language competencies, and collaborative appointments.
          </p>
        </div>

        <div className={styles.certificationsGrid}>
          {certificationsData.map((cert: Certification) => (
            <div key={cert.id} className={styles.certCard}>
              <div>
                <div className={styles.certHeader}>
                  <span className={styles.issuerTag}>{cert.issuer}</span>
                  <span className={styles.certTypeBadge}>{cert.credentialType}</span>
                </div>

                <h3 className={styles.certTitle}>{cert.title}</h3>
                <p className={styles.certDescription}>{cert.description}</p>
              </div>

              <div className={styles.certFooter}>
                <div className={styles.tagsRow}>
                  {cert.tags.map((tag) => (
                    <span key={tag} className={styles.certTag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className={styles.verificationText}>
                  <ShieldCheck size={12} color="#00e5ff" />
                  <span>{cert.verificationNote} • {cert.year}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
