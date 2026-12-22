"use client";

import React, { useState } from "react";
import { projectsData, Project } from "@/data/projects";
import styles from "./ProjectsSection.module.scss";
import { Cpu, ShieldAlert, ChevronDown, ChevronUp, Layers, CheckCircle2, Clock, ExternalLink, Gamepad2, FlaskConical, Code2, GitBranch } from "lucide-react";

export const ProjectsSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>("optimal");

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="projects" className="portfolio-section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="bullet" />
            <span>Live Deployments & Case Studies</span>
          </div>
          <h2 className="section-title">
            Machine Learning <span className="gradient-highlight">Deployments & Systems</span>
          </h2>
          <p className="section-subtitle">
            Interactive machine learning platforms, Generative AI & RAG assistants, deep learning physics labs, and 3D Unity action games built and deployed end-to-end.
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

                  <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", flexWrap: "wrap" }}>
                    {project.status === "Live Deployment" && (
                      <span className={`${styles.statusBadge} ${styles.liveBadge}`}>
                        <CheckCircle2 size={12} />
                        Live Deployment
                      </span>
                    )}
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
                    {project.status === "Playable APK Build Completed" && (
                      <span className={`${styles.statusBadge} ${styles.completed}`}>
                        <Gamepad2 size={12} />
                        Playable APK Build Completed
                      </span>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.githubButton}
                        title={`View source code for ${project.title}`}
                      >
                        <GitBranch size={12} />
                        <span>GitHub</span>
                        <ExternalLink size={12} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.liveButton}
                        title={`Open live app for ${project.title}`}
                      >
                        <span>Launch App</span>
                        <ExternalLink size={12} />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.liveButton}
                        title={`View GitHub repository for ${project.title}`}
                      >
                        <Code2 size={12} />
                        <span>GitHub</span>
                      </a>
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

                  {/* Optional Physics Labs / Domain Modules */}
                  {project.labs && project.labs.length > 0 && (
                    <div className={styles.labsContainer}>
                      <div className={styles.labsHeader}>
                        <FlaskConical size={14} />
                        <span>Interactive Physics Labs ({project.labs.length})</span>
                      </div>
                      <div className={styles.labsGrid}>
                        {project.labs.map((lab) => (
                          <span key={lab} className={styles.labBadge}>
                            {lab}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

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
                          cursor: "pointer",
                        }}
                      >
                        <span>{isExpanded ? "Collapse Details" : "Expand Case Study"}</span>
                        {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.mobileGithubButton}
                        >
                          <GitBranch size={12} />
                          <span>GitHub</span>
                          <ExternalLink size={12} />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.mobileLiveButton}
                        >
                          <span>Live App</span>
                          <ExternalLink size={12} />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.mobileLiveButton}
                        >
                          <Code2 size={12} />
                          <span>GitHub</span>
                        </a>
                      )}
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
