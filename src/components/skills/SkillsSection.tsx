"use client";

import React, { useState } from "react";
import { skillCategories, SkillCategory } from "@/data/skills";
import styles from "./SkillsSection.module.scss";
import { Info, Code2, BrainCircuit, Network, BarChart3, Eye, Gamepad2, GitBranch } from "lucide-react";

export const SkillsSection: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case "programming":
        return <Code2 size={20} color="#00e5ff" />;
      case "machine-learning":
        return <BrainCircuit size={20} color="#00e5ff" />;
      case "deep-learning":
        return <Network size={20} color="#8b5cf6" />;
      case "data-science":
        return <BarChart3 size={20} color="#10b981" />;
      case "computer-vision":
        return <Eye size={20} color="#ec4899" />;
      case "game-development":
        return <Gamepad2 size={20} color="#ff5500" />;
      case "dev-tools":
        return <GitBranch size={20} color="#f59e0b" />;
      default:
        return <Code2 size={20} color="#00e5ff" />;
    }
  };

  const displayedCategories =
    selectedFilter === "all"
      ? skillCategories
      : skillCategories.filter((c) => c.id === selectedFilter);

  return (
    <section id="skills" className="portfolio-section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="bullet" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="section-title">
            Skills & <span className="gradient-highlight">Architectures Explored</span>
          </h2>
          <p className="section-subtitle">
            A structured breakdown of core programming languages, predictive machine learning pipelines, deep learning conceptual models, and 3D game engines.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className={styles.categoryTabs} role="tablist" aria-label="Skills Category Filters">
          <button
            type="button"
            className={`${styles.tabBtn} ${selectedFilter === "all" ? styles.activeTab : ""}`}
            onClick={() => setSelectedFilter("all")}
          >
            All Categories
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`${styles.tabBtn} ${selectedFilter === cat.id ? styles.activeTab : ""}`}
              onClick={() => setSelectedFilter(cat.id)}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Skills Cards */}
        {displayedCategories.map((cat: SkillCategory) => (
          <div key={cat.id} className={styles.categoryCard}>
            <div className={styles.categoryHeader}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
                {getCategoryIcon(cat.id)}
                <div>
                  <h3 className={styles.categoryTitle}>{cat.title}</h3>
                  <p className={styles.categorySubtitle}>{cat.subtitle}</p>
                </div>
              </div>
            </div>

            <div className={styles.skillsGrid}>
              {cat.skills.map((skill) => (
                <div key={skill.name} className={styles.skillItem}>
                  <div className={styles.skillNameRow}>
                    <span className={styles.skillName}>{skill.name}</span>
                    <span className={styles.skillTag}>{skill.tag}</span>
                  </div>
                  {skill.description && (
                    <p className={styles.skillDesc}>{skill.description}</p>
                  )}
                </div>
              ))}
            </div>

            {cat.id === "deep-learning" && (
              <div className={styles.architecturesNote}>
                <Info size={18} color="#8b5cf6" style={{ flexShrink: 0 }} />
                <span>
                  <strong>Academic & Self-Directed Foundations:</strong> Deep learning architectures (Transformers, CNNs, RNNs, Seq2Seq) represent conceptual and experimental foundations explored through study and code analysis, not claims of enterprise production deployment.
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
