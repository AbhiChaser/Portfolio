"use client";

import React, { useState } from "react";
import { projectsData, Project } from "@/data/projects";
import styles from "./ProjectsSection.module.scss";
import { Cpu, ShieldAlert, ChevronDown, ChevronUp, Layers, CheckCircle2, Clock } from "lucide-react";

export const ProjectsSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>("car-price-predictor");

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="projects" className="portfolio-section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="bullet" />
            <span>Featured Case Studies</span>
          </div>
          <h2 className="section-title">
            Engineered <span className="gradient-highlight">Projects & Prototypes</span>
          </h2>
          <p className="section-subtitle">
            A comprehensive look at predictive machine learning pipelines, regression models, exploratory hyperparameter tuning, and a 3D dark fantasy action prototype.
          </p>
        </div>

        <div className={styles.projectsList}>
          {projectsData.map((project: Project) => {
            const isExpanded = expandedId === project.id;
            const isFantasy = !!project.isFantasy;

            return (
              <article
                key={project.id}
                className={`${styles.projectCard} ${isFantasy ? styles.fantasyCard : ""}`}
              >
                <div className={styles.projectHeader}>
                  <div className={styles.projectMeta}>
                    <span className={styles.projectNumber}>{project.number}</span>
                    <div>
                      <span className={styles.projectCategory}>{project.category}</span>
                      <h3 className={styles.projectTitle}>{project.title}</h3>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
                    {project.status === "Completed" && (
                      <span className={`${styles.statusBadge} ${styles.completed}`}>
                        <CheckCircle2 size={12} />
                        Completed Model
                      </span>
                    )}
                    {project.status === "In Progress" && (
                      <span className={`${styles.statusBadge} ${styles.inProgress}`}>
                        <Clock size={12} />
                        Active Development
                      </span>
                    )}
                    {project.status === "Prototype" && (
                      <span className={`${styles.statusBadge} ${styles.prototype}`}>
                        <ShieldAlert size={12} />
                        3D Prototype
                      </span>
                    )}
                  </div>
                </div>

                <div className={styles.projectBody}>
                  <p className={styles.projectTagline}>{project.tagline}</p>
                  <p className={styles.projectSummary}>{project.summary}</p>

                  {/* Highlights Grid */}
                  <div className={styles.detailsList}>
                    {project.keyDetails.map((detail, idx) => (
                      <div key={idx} className={styles.detailItem}>
                        <span className={styles.bulletDot} />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>

                  {/* Expandable Case Study Details */}
                  {isExpanded && project.metricsOrEvaluation && (
                    <div
                      style={{
                        margin: "1.5rem 0",
                        padding: "1.5rem",
                        borderRadius: "12px",
                        background: "rgba(0, 0, 0, 0.4)",
                        border: "1px solid rgba(255, 255, 255, 0.08)",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.75rem",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          color: isFantasy ? "#ff8833" : "#00e5ff",
                          marginBottom: "0.75rem",
                          display: "flex",
                          alignItems: "center",
                          gap: "0.5rem",
                        }}
                      >
                        <Layers size={14} />
                        <span>Evaluation Protocol & Methodology</span>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                        {project.metricsOrEvaluation.map((metric, mIdx) => (
                          <div
                            key={mIdx}
                            style={{
                              fontSize: "0.875rem",
                              color: "#cbd5e1",
                              display: "flex",
                              alignItems: "center",
                              gap: "0.5rem",
                            }}
                          >
                            <span style={{ color: isFantasy ? "#ff5500" : "#00e5ff" }}>•</span>
                            <span>{metric}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Footer Bar with Tech Stack & Expand Button */}
                  <div className={styles.techStackRow}>
                    <div className={styles.stackBadges}>
                      {project.stack.map((tech) => (
                        <span key={tech} className={styles.stackBadge}>
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
                      {project.algorithm && (
                        <div className={styles.algorithmBadge}>
                          <Cpu size={14} />
                          <span>{project.algorithm}</span>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => toggleExpand(project.id)}
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.75rem",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          color: "#94a3b8",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.35rem",
                          padding: "0.4rem 0.75rem",
                          borderRadius: "6px",
                          background: "rgba(255, 255, 255, 0.04)",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                        }}
                      >
                        <span>{isExpanded ? "Collapse Details" : "Expand Case Study"}</span>
                        {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
