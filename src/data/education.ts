export interface EducationEntry {
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  yearStatus: string;
  overview: string;
  courseworkOrFocus: string[];
}

export const educationData: EducationEntry[] = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    field: "Information Technology",
    institution: "Bharati Vidyapeeth (Deemed to be University), College of Engineering",
    location: "Pune, Maharashtra, India",
    period: "2026 – 2030",
    yearStatus: "First Year Undergraduate",
    overview:
      "Pursuing a rigorous four-year degree in Information Technology with a specialized self-driven focus on Machine Learning, Deep Learning, algorithmic computing, and 3D software development.",
    courseworkOrFocus: [
      "Engineering Mathematics & Computational Linear Algebra",
      "Object-Oriented Programming (C# & Python)",
      "Data Structures & Algorithmic Foundations",
      "Database Management Systems & Relational SQL",
      "Software Engineering Methodologies"
    ]
  }
];
