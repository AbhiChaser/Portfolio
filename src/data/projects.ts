export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: string;
  status: "Completed" | "Live Deployment" | "In Progress" | "Prototype" | "Playable APK Build Completed";
  algorithm?: string;
  stack: string[];
  labs?: string[];
  summary: string;
  keyDetails: string[];
  metricsOrEvaluation?: string[];
  highlights: string[];
  themeColor: string;
  accentGlow: string;
  liveUrl?: string;
  githubUrl?: string;
  isFantasy?: boolean;
}

export const projectsData: Project[] = [
  {
    id: "optimal",
    number: "01",
    title: "OptiMAL",
    tagline: "Interactive Machine Learning Experimentation & Benchmarking Platform",
    category: "ML Platform & Benchmarking",
    status: "Live Deployment",
    algorithm: "19 Classification & Regression Algorithms",
    stack: ["Python", "Streamlit", "Scikit-learn", "SHAP", "Pandas", "NumPy"],
    liveUrl: "https://optimal-v1.streamlit.app/",
    summary:
      "OptiMAL is an interactive machine learning experimentation and automated benchmarking platform supporting 19 classification and regression models with leak-free preprocessing, hyperparameter optimization, and SHAP explainability.",
    keyDetails: [
      "Engineered automated benchmarking engine evaluating up to 19 classification and regression algorithms side-by-side with stratified cross-validation.",
      "Integrated leak-free preprocessing pipelines with automatic imputation, categorical encoding, and feature scaling.",
      "Implemented hyperparameter tuning workflows utilizing GridSearchCV and RandomizedSearchCV across multi-parameter search spaces.",
      "Built comprehensive evaluation dashboard with performance metrics, overfitting diagnostics, interactive visualizations, and feature importance.",
      "Integrated SHAP (SHapley Additive exPlanations) for global and local model interpretability and explainable AI.",
      "Empowered users to compare models through interactive leaderboards, run real-time inference predictions, and export reproducible Python deployment code and reports."
    ],
    metricsOrEvaluation: [
      "Supported Models: 19 Classification & Regression Estimators",
      "Optimization: GridSearchCV & RandomizedSearchCV Tuning",
      "Validation Protocol: Stratified K-Fold Cross-Validation & Overfitting Diagnostics",
      "Explainability: SHAP Summary & Dependence Visualizations",
      "Live Deployment: Hosted on Streamlit Cloud"
    ],
    highlights: [
      "19 Supervised ML Models",
      "Automated Benchmarking",
      "SHAP Explainability",
      "Leak-Free Pipelines",
      "Grid & Random Search",
      "Leaderboard & Code Export"
    ],
    themeColor: "#00E5FF",
    accentGlow: "rgba(0, 229, 255, 0.3)"
  },
  {
    id: "heart-disease-predictor",
    number: "02",
    title: "Heart Disease Prediction System",
    tagline: "Multi-Algorithm Clinical Classification System & Model Comparison",
    category: "Machine Learning",
    status: "Live Deployment",
    algorithm: "Logistic Regression, KNN, Naive Bayes, Decision Tree, SVM",
    stack: ["Python", "Streamlit", "Scikit-learn", "Pandas", "Joblib", "Matplotlib"],
    liveUrl: "https://heart-disease-predictor-tbwnk4mk4jrb2tkpxuj9h8.streamlit.app/",
    summary:
      "A clinical diagnostic support web application comparing five supervised machine learning classifiers to accurately predict heart disease risk factors from physiological and medical indicators.",
    keyDetails: [
      "Conducted thorough data cleaning, correlation heatmapping, outlier handling, and duplicate removal on clinical cardiovascular datasets.",
      "Implemented stratified train-test splitting and robust feature scaling to maintain balanced class proportions without data leakage.",
      "Trained and benchmarked 5 distinct machine learning algorithms: Logistic Regression, K-Nearest Neighbors (KNN), Gaussian Naive Bayes, Decision Trees, and Support Vector Machines (SVM).",
      "Compared multi-model performance using Accuracy and F1 Score with comparative visualization charts.",
      "Serialized and persisted the highest-performing model, scaler transformers, and feature column artifacts using Joblib for production inference."
    ],
    metricsOrEvaluation: [
      "Algorithms Benchmarked: Logistic Regression, KNN, Naive Bayes, Decision Tree, SVM",
      "Primary Metrics: Accuracy Score & F1 Score",
      "Validation: Stratified Train-Test Split with Feature Scaling",
      "Deployment Pipeline: Streamlit Web UI + Joblib Artifact Serialization"
    ],
    highlights: [
      "5-Algorithm Comparison",
      "Accuracy & F1 Auditing",
      "Data Cleaning & Scaling",
      "Joblib Artifact Pipeline",
      "Interactive Streamlit App"
    ],
    themeColor: "#EC4899",
    accentGlow: "rgba(236, 72, 153, 0.3)"
  },
  {
    id: "life-insurance-predictor",
    number: "03",
    title: "Life Insurance Cost Predictor",
    tagline: "Statistical Feature Selection & Decision Tree Premium Estimation",
    category: "Machine Learning",
    status: "Live Deployment",
    algorithm: "Decision Tree Regressor (Chi-Square & Cramér's V Selection)",
    stack: ["Python", "Scikit-learn", "Pandas", "NumPy", "Flask / Render"],
    liveUrl: "https://life-insurance-predictor.onrender.com/",
    summary:
      "A predictive insurance pricing web application combining categorical encoding, BMI categorization, and rigorous Chi-Square statistical feature selection with a Decision Tree Regressor to forecast policy charges.",
    keyDetails: [
      "Built comprehensive feature engineering workflow: categorical encoding, BMI risk categorization, and continuous feature scaling.",
      "Executed correlation analysis and Chi-Square statistical hypothesis testing using Cramér's V to select statistically significant predictors.",
      "Trained a Decision Tree Regressor on isolated significant features to capture non-linear demographic and healthcare interaction thresholds.",
      "Partitioned the dataset on a 67% training and 33% testing split for unbiased validation.",
      "Evaluated regression accuracy and residual variance utilizing R² and Adjusted R² scores."
    ],
    metricsOrEvaluation: [
      "Statistical Selection: Chi-Square Test & Cramér's V Association",
      "Model Architecture: Decision Tree Regressor",
      "Data Partition: 67% Training / 33% Testing Split",
      "Evaluation Metrics: R² (Goodness of Fit) & Adjusted R²",
      "Deployment Platform: Render Cloud"
    ],
    highlights: [
      "Chi-Square & Cramér's V",
      "BMI Risk Categorization",
      "Decision Tree Regressor",
      "67/33 Train-Test Split",
      "R² & Adjusted R² Auditing"
    ],
    themeColor: "#8B5CF6",
    accentGlow: "rgba(139, 92, 246, 0.3)"
  },
  {
    id: "car-price-predictor",
    number: "04",
    title: "Ford Car Price Predictor",
    tagline: "Supervised Linear Regression with One-Hot & StandardScaler Pipelines",
    category: "Machine Learning",
    status: "Live Deployment",
    algorithm: "Linear Regression (One-Hot & StandardScaler)",
    stack: ["Python", "Pandas", "Scikit-learn", "Render"],
    liveUrl: "https://car-price-predictor-1-wib4.onrender.com",
    summary:
      "A production automotive valuation web application predicting Ford used vehicle prices using Linear Regression with one-hot encoding for categorical attributes and StandardScaler for numerical distributions.",
    keyDetails: [
      "Engineered automated preprocessing pipeline applying One-Hot Encoding to categorical features (transmission, fuel type) and StandardScaler to continuous attributes (mileage, engine size).",
      "Divided the automotive dataset into an 80% training and 20% testing split to ensure strict generalizability on unseen vehicles.",
      "Trained a Linear Regression model to identify linear price dependencies across vehicular specifications.",
      "Evaluated predictive accuracy comprehensively using R², Adjusted R², Mean Squared Error (MSE), and Root Mean Squared Error (RMSE)."
    ],
    metricsOrEvaluation: [
      "Preprocessing: One-Hot Encoding + StandardScaler Pipeline",
      "Data Split: 80% Training / 20% Testing Validation",
      "Evaluation Metrics: R², Adjusted R² (Variance Explained)",
      "Loss Metrics: Mean Squared Error (MSE) & Root Mean Squared Error (RMSE)",
      "Deployment Platform: Render Cloud"
    ],
    highlights: [
      "One-Hot & StandardScaler",
      "80/20 Train-Test Partition",
      "Linear Regression Model",
      "R², Adjusted R², MSE, RMSE",
      "Deployed on Render"
    ],
    themeColor: "#10B981",
    accentGlow: "rgba(16, 185, 129, 0.3)"
  },
  {
    id: "unguarded",
    number: "05",
    title: "UNGUARDED",
    tagline: "3D Dark Fantasy Action Prototype with Autonomous Enemy AI",
    category: "3D Game Development",
    status: "Prototype",
    algorithm: "Finite State Machine & NavMesh AI",
    stack: ["Unity", "C#", "NavMesh", "Shader Graph", "Blender"],
    liveUrl: "https://arga-studios.netlify.app/",
    summary:
      "An atmospheric 3D game prototype set in a grim dark fantasy universe, developed under ARGA Studios, featuring intelligent hostile combatants, environmental systems, and real-time mechanics.",
    keyDetails: [
      "Engineered autonomous enemy AI behaviors in C# with distinct state transitions (Patrol, Detect, Chase, Melee Engage).",
      "Implemented Unity NavMesh navigation systems enabling hostile agents to calculate dynamic paths around complex terrain obstacles.",
      "Programmed responsive combat mechanics, attack timing windows, hit-detection raycasts, and player interaction feedback.",
      "Designed dynamic environmental systems including real-time day/night lighting cycles and atmospheric mood shaders.",
      "Current development state: Active combat debugging, AI parameter refinement, and player-loop polish in Unity engine, showcased on ARGA Studios."
    ],
    metricsOrEvaluation: [
      "Studio: ARGA Studios (arga-studios.netlify.app)",
      "Engine: Unity 3D Engine",
      "Architecture: Component-driven C# Scripts",
      "Systems: NavMesh Pathfinding, Combat FSM, Day/Night Atmosphere",
      "Current Phase: Debugging & Physics/Collision Polish"
    ],
    highlights: ["ARGA Studios Flagship", "Autonomous Enemy AI", "NavMesh Pathfinding", "Dark Fantasy Atmosphere", "Real-Time Combat & Lighting"],
    themeColor: "#FF5500",
    accentGlow: "rgba(255, 85, 0, 0.35)",
    isFantasy: true
  },
  {
    id: "documind",
    number: "06",
    title: "DocuMind",
    tagline: "AI-Powered Document Assistant",
    category: "Generative AI | RAG | NLP",
    status: "Completed",
    algorithm: "RAG Pipeline & Vector Embeddings",
    stack: ["Python", "Google Gemini", "LangChain", "ChromaDB", "Streamlit", "Vector Embeddings"],
    summary:
      "An AI-powered document question-answering application that allows users to upload PDF, TXT, and DOCX files and interact with their content through a conversational interface.",
    keyDetails: [
      "Multi-format document uploading supporting PDF, TXT, and DOCX files.",
      "End-to-end Retrieval-Augmented Generation (RAG) pipeline orchestrated with LangChain and Google Gemini.",
      "Context-aware conversational question answering grounded directly in uploaded document content.",
      "Semantic document retrieval powered by ChromaDB and dense Vector Embeddings.",
      "AI-powered information extraction for rapid comprehension and synthesis."
    ],
    metricsOrEvaluation: [
      "Supported Formats: PDF, TXT, DOCX",
      "Pipeline: Retrieval-Augmented Generation (RAG)",
      "LLM & Framework: Google Gemini & LangChain",
      "Vector Store: ChromaDB with Semantic Vector Embeddings",
      "Interface: Conversational Streamlit Web Application"
    ],
    highlights: [
      "Multi-Format Upload",
      "RAG Pipeline",
      "Conversational Q&A",
      "Semantic Retrieval",
      "Information Extraction"
    ],
    themeColor: "#00E5FF",
    accentGlow: "rgba(0, 229, 255, 0.3)",
    githubUrl: "https://github.com/AbhiChaser/DocuMind"
  },
  {
    id: "physicsmind",
    number: "07",
    title: "PhysicsMind",
    tagline: "Deep Learning Meets Physics",
    category: "Deep Learning | Artificial Intelligence | Physics",
    status: "Live Deployment",
    algorithm: "Neural Network Modelling & Prediction",
    stack: ["Python", "TensorFlow/Keras", "NumPy", "Pandas", "Matplotlib", "Streamlit"],
    labs: [
      "Mechanics Lab",
      "Wave Lab",
      "Optics Lab",
      "Field Lab",
      "Thermal Lab",
      "Flow Lab",
      "Quantum Lab",
      "Semiconductor Lab"
    ],
    summary:
      "An interactive deep learning platform that explores the application of neural networks across different domains of physics. It allows users to understand, experiment with, and explore how machine learning can model complex physical phenomena.",
    keyDetails: [
      "Domain-specific physics laboratories spanning eight core areas from classical mechanics to quantum and semiconductor physics.",
      "Neural network-based modelling and prediction built with TensorFlow/Keras.",
      "Interactive experimentation and visualizations powered by Matplotlib and Streamlit.",
      "Exploration of deep learning applications in modelling complex physical phenomena.",
      "Optional manual neural architecture and training controls for hands-on experimentation."
    ],
    metricsOrEvaluation: [
      "Laboratories: 8 Domain-Specific Physics Labs",
      "Deep Learning Engine: TensorFlow / Keras",
      "Scientific Stack: NumPy, Pandas, Matplotlib",
      "Controls: Optional Manual Neural Architecture & Training",
      "Interface: Interactive Streamlit Platform"
    ],
    highlights: [
      "8 Physics Labs",
      "Neural Network Modelling",
      "Interactive Visualizations",
      "Manual Architecture Controls"
    ],
    themeColor: "#8B5CF6",
    accentGlow: "rgba(139, 92, 246, 0.3)",
    liveUrl: "https://physicsmind-99y46esknkvy6hvu6mgybe.streamlit.app/"
  },
  {
    id: "thundergod",
    number: "08",
    title: "ThunderGod",
    tagline: "3D Action Game — Dynamic Combat & Enemy Encounters",
    category: "Game Development | Unity | C#",
    status: "Playable APK Build Completed",
    algorithm: "Dynamic Combat & Deadinel AI",
    stack: ["Unity", "C#", "3D Game Development"],
    summary:
      "A 3D action game developed under ARGA (Abhinav Raj Gaming and Animations Studio), featuring dynamic combat, enemy encounters, and multiple attack mechanics.",
    keyDetails: [
      "Immersive 3D gameplay environment engineered in Unity with C#.",
      "Two distinct enemy categories: Ground and Air Deadinels.",
      "Multiple attack mechanics: Splash, Lightning Hit, and Run-Strike.",
      "Dynamic combat encounters and responsive gameplay interactions.",
      "Playable Android APK build completed under ARGA (Abhinav Raj Gaming and Animations Studio)."
    ],
    metricsOrEvaluation: [
      "Studio: ARGA (Abhinav Raj Gaming and Animations Studio)",
      "Engine & Language: Unity 3D & C#",
      "Enemy Categories: Ground Deadinels & Air Deadinels",
      "Attack Mechanics: Splash, Lightning Hit, Run-Strike",
      "Project Status: Playable APK build completed"
    ],
    highlights: [
      "3D Gameplay Environment",
      "Ground & Air Deadinels",
      "Splash / Lightning / Run-Strike",
      "Playable APK Build"
    ],
    themeColor: "#FF5500",
    accentGlow: "rgba(255, 85, 0, 0.35)",
    isFantasy: true
  }
];
