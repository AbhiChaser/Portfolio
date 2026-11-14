"use client";

import dynamic from "next/dynamic";
import { Navbar } from "@/components/navigation/Navbar";
import { AboutSection } from "@/components/about/AboutSection";
import { SkillsSection } from "@/components/skills/SkillsSection";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { EducationSection } from "@/components/education/EducationSection";
import { AchievementsSection } from "@/components/achievements/AchievementsSection";
import { CertificationsSection } from "@/components/certifications/CertificationsSection";
import { QuotesSection } from "@/components/quotes/QuotesSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { Footer } from "@/components/footer/Footer";

// Dynamic import for the WebGL dragon intro — client only, no SSR
const DragonIntro = dynamic(
  () =>
    import("@/components/intro/DragonIntro").then((mod) => ({
      default: mod.DragonIntro,
    })),
  {
    ssr: false,
    loading: () => (
      <div
        style={{
          width: "100vw",
          height: "100vh",
          background: "#030305",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#94a3b8",
          fontFamily: "monospace",
          fontSize: "0.875rem",
          letterSpacing: "0.15em",
        }}
      >
        INITIALIZING EXPERIENCE...
      </div>
    ),
  }
);

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <DragonIntro />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <AchievementsSection />
        <CertificationsSection />
        <QuotesSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
