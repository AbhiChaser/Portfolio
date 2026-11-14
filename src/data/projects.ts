export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: "Machine Learning" | "3D Game Development";
  status: "Completed" | "In Progress" | "Prototype";
  algorithm?: string;
  stack: string[];
  summary: string;
  keyDetails: string[];
  metricsOrEvaluation?: string[];
  highlights: string[];
  themeColor: string;
  accentGlow: string;
  isFantasy?: boolean;
}

export const projectsData: Project[] = [
  {
    id: "car-price-predictor",
    number: "01",
    title: "Car Price Predictor",
    tagline: "Supervised Regression Model for Automotive Valuation",
    category: "Machine Learning",
    status: "Completed",
    algorithm: "Linear Regression",
    stack: ["Python", "Pandas", "Scikit-learn"],
    summary:
      "A predictive machine learning system designed to estimate vehicle market prices based on historical automotive attributes and specifications.",
    keyDetails: [
      "Engineered data preprocessing pipeline using Pandas to handle raw vehicular feature distributions, categorical variables, and missing entries.",
      "Partitioned datasets using scikit-learn train-test splitting to ensure unbiased evaluation across unseen test distributions.",
      "Trained a Linear Regression baseline algorithm to model continuous price dependencies across vehicle parameters.",
      "Conducted rigorous model performance validation using statistical regression metrics: R² (Coefficient of Determination), Mean Absolute Error (MAE), and Mean Squared Error (MSE)."
    ],
    metricsOrEvaluation: [
      "Evaluation Metric: R² (Goodness of Fit)",
      "Loss Metric: Mean Absolute Error (MAE)",
      "Variance Metric: Mean Squared Error (MSE)"
    ],
    highlights: ["Data Preprocessing Pipeline", "Train-Test Validation", "Linear Regression Fit", "R² / MAE / MSE Auditing"],
    themeColor: "#00E5FF",
    accentGlow: "rgba(0, 229, 255, 0.25)"
  },
  {
    id: "life-insurance-predictor",
    number: "02",
    title: "Life Insurance Predictor",
    tagline: "Non-Linear Decision Tree Regression for Policy Premium Estimation",
    category: "Machine Learning",
    status: "Completed",
    algorithm: "Decision Tree Regressor",
    stack: ["Python", "Pandas", "Scikit-learn"],
    summary:
      "A machine learning regression model built to forecast insurance premiums and policy risk profiles by analyzing demographic and health indicators.",
    keyDetails: [
      "Constructed structured data preparation workflows utilizing Pandas for categorical encoding and feature normalization.",
      "Utilized train-test splitting protocols to separate training observations from validation cases.",
      "Implemented a Decision Tree Regressor to capture non-linear interactions and branch-based demographic decision thresholds.",
      "Assessed predictive accuracy and residual errors through systematic calculation of R², MAE, and MSE."
    ],
    metricsOrEvaluation: [
      "Evaluation Metric: R² Score",
      "Mean Absolute Error (MAE)",
      "Mean Squared Error (MSE)"
    ],
    highlights: ["Feature Transformation", "Decision Tree Architecture", "Non-linear Split Optimization", "Multi-metric Evaluation"],
    themeColor: "#8B5CF6",
    accentGlow: "rgba(139, 92, 246, 0.25)"
  },
  {
    id: "heart-disease-predictor",
    number: "03",
    title: "Heart Disease Predictor",
    tagline: "Classification Pipeline with Randomized Hyperparameter Search",
    category: "Machine Learning",
    status: "In Progress",
    algorithm: "Comparative Classification (In Progress)",
    stack: ["Python", "Scikit-learn", "Pandas"],
    summary:
      "An active machine learning classification project exploring clinical indicators to identify the presence of heart disease risk factors.",
    keyDetails: [
      "Architecting a binary classification pipeline to differentiate at-risk patient metrics from baseline physiological data.",
      "Exploring and benchmarking multiple supervised classification algorithms within scikit-learn.",
      "Employing RandomizedSearchCV across hyperparameter distributions to efficiently sample model configurations and tuning spaces.",
      "Current phase: Hyperparameter tuning and model selection in active execution; final model selection and validation benchmark scores remain pending rigorous cross-validation."
    ],
    metricsOrEvaluation: [
      "Status: Model selection & hyperparameter exploration in progress",
      "Tuning Engine: RandomizedSearchCV",
      "Benchmark: Multi-algorithm cross-validation (Pending Final Selection)"
    ],
    highlights: ["Active Research & Development", "RandomizedSearchCV", "Cross-Algorithm Benchmark", "Clinical Feature Ingestion"],
    themeColor: "#EC4899",
    accentGlow: "rgba(236, 72, 153, 0.25)"
  },
  {
    id: "unguarded",
    number: "04",
    title: "UNGUARDED",
    tagline: "3D Dark Fantasy Action Prototype with Autonomous Enemy AI",
    category: "3D Game Development",
    status: "Prototype",
    algorithm: "Finite State Machine & NavMesh AI",
    stack: ["Unity", "C#", "NavMesh", "Shader Graph"],
    summary:
      "An atmospheric 3D game prototype set in a grim fantasy universe, featuring intelligent hostile combatants, environmental systems, and real-time mechanics.",
    keyDetails: [
      "Engineered autonomous enemy AI behaviors in C# with distinct state transitions (Patrol, Detect, Chase, Melee Engage).",
      "Implemented Unity NavMesh navigation systems enabling hostile agents to calculate dynamic paths around complex terrain obstacles.",
      "Programmed responsive combat mechanics, attack timing windows, hit-detection raycasts, and player interaction feedback.",
      "Designed dynamic environmental systems including real-time day/night lighting cycles and atmospheric mood shaders.",
      "Current development state: Active combat debugging, AI parameter refinement, and player-loop polish in Unity engine."
    ],
    metricsOrEvaluation: [
      "Engine: Unity 3D Engine",
      "Architecture: Component-driven C# Scripts",
      "Systems: NavMesh Pathfinding, Combat FSM, Day/Night Atmosphere",
      "Current Phase: Debugging & Physics/Collision Polish"
    ],
    highlights: ["Autonomous Enemy AI", "NavMesh Pathfinding", "Dark Fantasy Atmosphere", "Real-Time Combat & Lighting"],
    themeColor: "#FF5500",
    accentGlow: "rgba(255, 85, 0, 0.35)",
    isFantasy: true
  }
];
