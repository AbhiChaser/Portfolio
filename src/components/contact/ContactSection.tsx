"use client";

import React, { useState } from "react";
import { personalData } from "@/data/personal";
import styles from "./ContactSection.module.scss";
import { Mail, GitBranch, Network, Copy, Check } from "lucide-react";

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const handleCopyEmail = async () => {
    setCopyError(false);
    try {
      await navigator.clipboard.writeText(personalData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy email address:", error);
      setCopyError(true);
    }
  };

  return (
    <section id="contact" className="portfolio-section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="bullet" />
            <span>Get In Touch</span>
          </div>
        </div>

        <div className={styles.contactGrid}>
          <div className={styles.contactInfo}>
            <h2 className={styles.contactHeadline}>
              Let&apos;s Build<br />Something.
            </h2>
            <p className={styles.contactSubtext}>
              Whether you&apos;re interested in collaboration, research discussions, AI/ML projects, or game development conversations — I&apos;m always open to connecting.
            </p>

            <div className={styles.linksList}>
              {/* Email */}
              <div className={styles.contactLink}>
                <div className={styles.linkIcon}>
                  <Mail size={20} />
                </div>
                <div>
                  <div className={styles.linkLabel}>Email</div>
                  <a href={`mailto:${personalData.email}`} className={styles.linkValue}>
                    {personalData.email}
                  </a>
                </div>
                <button
                  type="button"
                  className={styles.copyBtn}
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  <span aria-live="polite">
                    {copyError ? "Copy failed" : copied ? "Copied!" : "Copy"}
                  </span>
                </button>
              </div>

              {/* GitHub */}
              <a
                href={personalData.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactLink}
              >
                <div className={styles.linkIcon}>
                  <GitBranch size={20} />
                </div>
                <div>
                  <div className={styles.linkLabel}>GitHub</div>
                  <div className={styles.linkValue}>github.com/AbhiChaser</div>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href={personalData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactLink}
              >
                <div className={styles.linkIcon}>
                  <Network size={20} />
                </div>
                <div>
                  <div className={styles.linkLabel}>LinkedIn</div>
                  <div className={styles.linkValue}>Abhinav Raj</div>
                </div>
              </a>

              {/* Instagram */}
              <a
                href={personalData.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactLink}
              >
                <div className={styles.linkIcon}>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </div>
                <div>
                  <div className={styles.linkLabel}>Instagram</div>
                  <div className={styles.linkValue}>@kr__abhinavraj</div>
                </div>
              </a>
            </div>
          </div>

          {/* Visual Card */}
          <div className={styles.contactVisual}>
            <div className={styles.availabilityBadge}>
              <span className={styles.pulseOnline} />
              <span>Open to Collaborate</span>
            </div>
            <div className={styles.visualName}>Abhinav Raj</div>
            <div className={styles.visualTagline}>{personalData.tagline}</div>
            <p style={{ color: "#94a3b8", fontSize: "0.9375rem", maxWidth: 340, lineHeight: 1.6 }}>
              {personalData.availability}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
