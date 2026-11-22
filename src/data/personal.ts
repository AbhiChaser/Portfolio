export interface PersonalData {
  name: string;
  firstName: string;
  lastName: string;
  tagline: string;
  role: string;
  shortBio: string;
  fullBio: string;
  educationSummary: string;
  institution: string;
  degree: string;
  batch: string;
  email: string;
  github: string;
  linkedin: string;
  instagram: string;
  argaStudios?: string;
  portrait: string;
  portraitFallback: string;
  location: string;
  availability: string;
}

export const personalData: PersonalData = {
  name: "Abhinav Raj",
  firstName: "Abhinav",
  lastName: "Raj",
  tagline: "Building Intelligence. Creating Worlds.",
  role: "Aspiring AI/ML Engineer | Information Technology Undergraduate | Game Developer",
  shortBio:
    "First-year Information Technology undergraduate passionate about machine intelligence, neural networks, predictive systems, and immersive 3D game experiences.",
  fullBio:
    "First-year Information Technology undergraduate interested in Machine Learning, Deep Learning, AI engineering and software development. Experienced in building predictive ML models using Python and Scikit-learn, with knowledge of neural network architectures and data science workflows. Also interested in interactive 3D game development using Unity and C#.",
  educationSummary:
    "B.Tech in Information Technology — Bharati Vidyapeeth (Deemed to be University), College of Engineering, Pune",
  institution: "Bharati Vidyapeeth (Deemed to be University), College of Engineering, Pune",
  degree: "B.Tech in Information Technology",
  batch: "2026–2030 (First Year)",
  email: "abhinavrajbeast1290@gmail.com",
  github: "https://github.com/AbhiChaser",
  linkedin: "https://www.linkedin.com/in/abhinav-raj-1ab063373/",
  instagram: "https://www.instagram.com/kr__abhinavraj?bqrl=d3Nsc2RucmlkdG1s",
  argaStudios: "https://arga-studios.netlify.app/",
  portrait: "/images/abhinav-raj-portrait.webp",
  portraitFallback: "/images/abhinav-raj-portrait.jpg",
  location: "Pune, Maharashtra, India",
  availability: "Open to research collaborations, AI/ML projects & game development discussions",
};
