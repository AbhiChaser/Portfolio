export interface SkillItem {
  name: string;
  tag: string;
  description?: string;
  featured?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    subtitle: "Core Languages & Systems",
    iconName: "Code2",
    skills: [
      { name: "Python", tag: "Primary Language", description: "Data science, machine learning models, scripting", featured: true },
      { name: "C#", tag: "Object-Oriented", description: "Game architecture, Unity scripting, logic design", featured: true },
      { name: "SQL", tag: "Data Querying", description: "Relational database querying and data management" }
    ]
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    subtitle: "Predictive Modeling & Evaluation",
    iconName: "BrainCircuit",
    skills: [
      { name: "Scikit-learn", tag: "Primary ML Library", description: "Supervised learning algorithms and model pipelines", featured: true },
      { name: "Regression", tag: "Supervised Modeling", description: "Linear and decision tree regression modeling", featured: true },
      { name: "Classification", tag: "Supervised Modeling", description: "Binary & multiclass pattern classification", featured: true },
      { name: "Model Evaluation", tag: "Validation", description: "R², MAE, MSE, confusion matrix, precision/recall", featured: true },
      { name: "Cross-validation", tag: "Robust Testing", description: "K-fold validation preventing overfitting" },
      { name: "Hyperparameter Tuning", tag: "Optimization", description: "RandomizedSearchCV & parameter space search", featured: true }
    ]
  },
  {
    id: "deep-learning",
    title: "Deep Learning",
    subtitle: "Architectures Explored & Theoretical Foundations",
    iconName: "Network",
    skills: [
      { name: "TensorFlow", tag: "Framework Explored", description: "Deep learning workflows and tensor computation" },
      { name: "Keras", tag: "High-Level API", description: "Rapid neural network experimentation" },
      { name: "ANN", tag: "Fundamentals Explored", description: "Artificial neural network feedforward layers" },
      { name: "CNN", tag: "Architecture Explored", description: "Convolutional feature extraction for visual patterns", featured: true },
      { name: "RNN", tag: "Architecture Explored", description: "Recurrent sequences and temporal dependency modeling" },
      { name: "Transformers", tag: "Modern SOTA Explored", description: "Self-attention mechanisms and query-key-value vectors", featured: true },
      { name: "Encoder–Decoder", tag: "Sequence Architectures", description: "Seq2Seq mappings and representation learning" }
    ]
  },
  {
    id: "data-science",
    title: "Data Science",
    subtitle: "Pipelines, Wrangling & Visual Analysis",
    iconName: "BarChart3",
    skills: [
      { name: "Pandas", tag: "Data Manipulation", description: "DataFrames, cleaning, feature transformation", featured: true },
      { name: "NumPy", tag: "Numerical Computing", description: "Multi-dimensional array mathematics", featured: true },
      { name: "Matplotlib", tag: "Data Visualization", description: "Analytical plots, histograms, error curves" },
      { name: "Seaborn", tag: "Statistical Graphics", description: "Correlation heatmaps, distribution plots" }
    ]
  },
  {
    id: "computer-vision",
    title: "Computer Vision",
    subtitle: "Image Processing & Spatial Operations",
    iconName: "Eye",
    skills: [
      { name: "OpenCV", tag: "Computer Vision", description: "Image filtering, thresholding, edge detection and matrix ops", featured: true }
    ]
  },
  {
    id: "game-development",
    title: "Game Development",
    subtitle: "Interactive 3D Worlds & Logic",
    iconName: "Gamepad2",
    skills: [
      { name: "Unity", tag: "Engine", description: "3D physics, scene management, component architecture", featured: true },
      { name: "AI & State Machines", tag: "Game Systems", description: "Patrol, chase, attack states and behaviour trees", featured: true },
      { name: "NavMesh Navigation", tag: "Pathfinding", description: "Dynamic spatial navigation for non-player entities" },
      { name: "Combat & Lighting", tag: "Mechanics", description: "Melee/hitbox logic and day-night cycle shaders" }
    ]
  },
  {
    id: "dev-tools",
    title: "Development Tools",
    subtitle: "Version Control & Collaboration",
    iconName: "GitBranch",
    skills: [
      { name: "Git", tag: "Version Control", description: "Branching, committing, merge resolution", featured: true },
      { name: "GitHub", tag: "Remote Collaboration", description: "Repository hosting and project version tracking", featured: true }
    ]
  }
];
