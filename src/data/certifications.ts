export interface Certification {
  id: string;
  title: string;
  issuer: "HackerRank" | "IEEE" | "Other";
  credentialType: "Skill Certification" | "Role Certification" | "Appointment & Selection";
  year: string;
  description: string;
  verificationNote: string;
  tags: string[];
  accent: string;
}

export const certificationsData: Certification[] = [
  {
    id: "hackerrank-python-basic",
    title: "Python (Basic) Certification",
    issuer: "HackerRank",
    credentialType: "Skill Certification",
    year: "2026",
    description:
      "Validates foundational proficiency in Python programming, core language semantics, functional data processing, control flows, and standard library execution.",
    verificationNote: "Verified HackerRank Skill Assessment",
    tags: ["Python", "Algorithms", "Core Syntax", "Data Structures"],
    accent: "#00E5FF"
  },
  {
    id: "hackerrank-csharp-basic",
    title: "C# (Basic) Certification",
    issuer: "HackerRank",
    credentialType: "Skill Certification",
    year: "2026",
    description:
      "Demonstrates core competency in C# object-oriented programming principles, class designs, collections, exception handling, and memory-safe code patterns.",
    verificationNote: "Verified HackerRank Skill Assessment",
    tags: ["C#", ".NET Logic", "OOP", "Data Types"],
    accent: "#3B82F6"
  },
  {
    id: "hackerrank-swe-intern-role",
    title: "Software Engineer Intern (Role Certification)",
    issuer: "HackerRank",
    credentialType: "Role Certification",
    year: "2026",
    description:
      "Demonstrated core competency across key software engineering fundamentals via standardized HackerRank role assessment covering problem-solving, modular code architecture, and debugging. Note: Standardized role-readiness credential; does not denote corporate employment.",
    verificationNote: "HackerRank Standardized Role Assessment",
    tags: ["Software Engineering", "Problem Solving", "System Fundamentals", "Debugging"],
    accent: "#8B5CF6"
  },
  {
    id: "ieee-cis-volunteer",
    title: "IEEE Computational Intelligence Society — Volunteer Member",
    issuer: "IEEE",
    credentialType: "Appointment & Selection",
    year: "2026",
    description:
      "Selected as a Non-IEEE Volunteer Member within the IEEE Computational Intelligence Society (CIS), engaging in computational intelligence initiatives, research circles, and student technology forums.",
    verificationNote: "Official Certificate of Selection — IEEE CIS",
    tags: ["Computational Intelligence", "IEEE CIS", "Technical Community", "Leadership"],
    accent: "#EC4899"
  }
];
