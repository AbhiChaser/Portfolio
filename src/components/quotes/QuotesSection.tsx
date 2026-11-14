"use client";

import React from "react";
import styles from "./QuotesSection.module.scss";

export const QuotesSection: React.FC = () => {
  return (
    <section id="philosophy" className="portfolio-section">
      <div className="container">
        <div className="section-header" style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto 4rem" }}>
          <div className="section-eyebrow" style={{ justifyContent: "center" }}>
            <span className="bullet" />
            <span>Philosophy & Principles</span>
          </div>
          <h2 className="section-title">
            Beyond the Code. <span className="rainbow-highlight">Beyond the Ordinary.</span>
          </h2>
          <p className="section-subtitle" style={{ margin: "1rem auto 0" }}>
            Unfiltered perspectives driving development standards, curiosity, and iterative execution.
          </p>
        </div>

        <div className={styles.quotesContainer}>
          {/* Quote 01 — Work Ethic */}
          <div className={styles.quoteBlock}>
            <div className={styles.quoteMeta}>
              <div className={styles.categoryTag}>
                <span className="bullet" style={{ width: 6, height: 6, borderRadius: "50%", background: "#00e5ff" }} />
                <span>QUOTE 01</span>
              </div>
              <span className={styles.themeLabel}>WORK ETHIC</span>
            </div>

            <blockquote className={styles.quoteBody}>
              &ldquo;I don&apos;t believe in waiting for the perfect moment.{" "}
              <span className={styles.accentHighlight}>
                I build, experiment, fail, learn, and build again.
              </span>{" "}
              My standards are high, my curiosity relentless, and my ambitions never let me settle. I may take detours, but I never abandon the destination. For me, hard work isn&apos;t about looking busy —{" "}
              <span className={styles.accentHighlight}>
                it&apos;s about turning ideas into something real.
              </span>
              &rdquo;
            </blockquote>

            <div className={styles.quoteAuthor}>
              <div className={styles.authorLine} />
              <span className={styles.authorName}>Abhinav Raj</span>
            </div>
          </div>

          {/* Quote 02 — Personality */}
          <div className={styles.quoteBlock}>
            <div className={styles.quoteMeta}>
              <div className={styles.categoryTag}>
                <span className="bullet" style={{ width: 6, height: 6, borderRadius: "50%", background: "#ec4899" }} />
                <span>QUOTE 02</span>
              </div>
              <span className={styles.themeLabel}>PERSONALITY</span>
            </div>

            <blockquote className={styles.quoteBody}>
              &ldquo;I&apos;m a curious mind with an ambitious spirit —{" "}
              <span className={styles.accentHighlight}>
                someone who questions the ordinary, thinks beyond limitations
              </span>
              , and finds excitement in possibilities. I&apos;m{" "}
              <span className={styles.accentHighlight}>
                analytical yet creative, rational yet emotional
              </span>
              , independent yet always eager to learn.&rdquo;
            </blockquote>

            <div className={styles.quoteAuthor}>
              <div className={styles.authorLine} style={{ background: "#ec4899" }} />
              <span className={styles.authorName}>Abhinav Raj</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
