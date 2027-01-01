export type Architecture =
  | { type: "linear"; nodes: string[] }
  | {
      type: "multimodal";
      source: string;
      branches: { label: string; model: string }[];
      target: string;
    };

export type Project = {
  slug: string;
  index: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  architecture: Architecture;
  github: string | null;
  demo: string | null;
  overview: string;
  problem: string;
  dataPipeline: string[];
  aiApproach: string | null;
  screenshots: string[];
  results: string[];
  challenges: string[];
  learnings: string[];
};

export const projects: Project[] = [
  // ── 01  PhD Agent ──
  {
    slug: "phd-agent",
    index: "01",
    title: "PhD Agent — Candidature autonome",
    category: "AI AGENTS · LLM · AUTOMATION",
    description:
      "Agent autonome multi-étapes qui trouve des offres de doctorat, recherche le directeur, rédige un dossier personnalisé (CV LaTeX, lettre de motivation), le fait relire par un critique IA, attend la validation humaine, puis soumet via le navigateur.",
    technologies: [
      "Python",
      "LangGraph",
      "Mistral / OpenAI",
      "Streamlit",
      "Playwright",
      "SQLite",
      "scikit-learn",
      "LaTeX",
    ],
    architecture: {
      type: "linear",
      nodes: [
        "Scout",
        "Filter / Matcher",
        "Researcher",
        "Writer",
        "Critic",
        "Human Approval",
        "Submitter",
        "Tracker",
      ],
    },
    github: "https://github.com/1uxor/phd-agent",
    demo: null,
    overview:
      "Un pipeline de 9 nœuds orchestré par LangGraph : scraping des offres, matching TF-IDF avec le profil, recherche du directeur (OpenAlex, theses.fr), génération de dossier, relecture par agent critique, validation humaine et soumission automatisée.",
    problem:
      "Automatiser le processus fastidieux de candidature à des offres de doctorat financées tout en maintenant la qualité et la personnalisation.",
    dataPipeline: [
      "Scraping doctorat.gouv.fr",
      "Matching TF-IDF profil ↔ offre",
      "Recherche directeur via OpenAlex / theses.fr",
      "Génération CV LaTeX + lettre de motivation",
      "Review par agent critique IA",
      "Soumission automatisée via Playwright",
    ],
    aiApproach:
      "Architecture multi-agents LangGraph avec boucle human-in-the-loop. TF-IDF pour le matching, LLM (Mistral/OpenAI) pour la rédaction et la critique.",
    screenshots: [],
    results: [],
    challenges: [],
    learnings: [],
  },

  // ── 02  Credit Scoring & Fairness ──
  {
    slug: "credit-scoring-fairness",
    index: "02",
    title: "Credit Scoring & Fairness",
    category: "MACHINE LEARNING · RESEARCH",
    description:
      "Benchmark de modèles de scoring crédit (Logistic Regression vs LightGBM vs XGBoost) avec analyse d'équité pour les emprunteurs thin-file, explainabilité SHAP et contexte réglementaire Bank Al-Maghrib.",
    technologies: [
      "Python",
      "scikit-learn",
      "XGBoost",
      "LightGBM",
      "SHAP",
      "Fairlearn",
      "Optuna",
      "Matplotlib",
    ],
    architecture: {
      type: "linear",
      nodes: [
        "Data Prep",
        "Feature Engineering",
        "Model Training",
        "Fairness Audit",
        "SHAP Explain",
        "Calibration",
      ],
    },
    github: "https://github.com/1uxor/credit-scoring-fairness",
    demo: null,
    overview:
      "Projet de recherche comparant scorecard classique et gradient boosting pour la prédiction de défaut de crédit, avec un focus sur l'équité envers les emprunteurs sans historique bancaire (proxy PME marocaines).",
    problem:
      "Évaluer si les modèles de scoring automatisés amplifient les biais envers les populations sous-bancarisées, et proposer des mesures de mitigation.",
    dataPipeline: [
      "Préparation et encoding des features",
      "Optimisation hyperparamètres via Optuna",
      "Entraînement LR / LightGBM / XGBoost",
      "Audit fairness (demographic parity, equalized odds)",
      "Explainabilité SHAP",
      "Calibration isotonique + ThresholdOptimizer",
    ],
    aiApproach:
      "Comparaison scorecard logistique vs gradient boosting. Fairlearn pour l'audit et la mitigation des biais. SHAP pour l'interprétabilité.",
    screenshots: [],
    results: [],
    challenges: [],
    learnings: [],
  },

  // ── 03  Trading Agents ──
  {
    slug: "trading-agents",
    index: "03",
    title: "Trading Agents — Multi-Agent Platform",
    category: "AI AGENTS · FINTECH",
    description:
      "Plateforme de trading algorithmique multi-agents avec stratégies IA, gestion du risque obligatoire (kill switch, stop-loss), backtesting et dashboard React temps réel avec WebSocket.",
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "SQLAlchemy",
      "OpenAI / Anthropic",
      "MetaTrader 5",
      "WebSocket",
    ],
    architecture: {
      type: "linear",
      nodes: [
        "Market Data",
        "Strategy Agents",
        "Risk Manager",
        "Execution",
        "Portfolio DB",
        "React Dashboard",
      ],
    },
    github: "https://github.com/1uxor/trading_agents",
    demo: null,
    overview:
      "Agents multiples (rule-based et LLM-driven) opérant sur des données de marché en temps réel, avec un risk manager centralisé et un dashboard React/WebSocket pour le monitoring live.",
    problem:
      "Construire une plateforme de trading où plusieurs stratégies coexistent avec un contrôle de risque strict et une visibilité temps réel.",
    dataPipeline: [
      "Ingestion données de marché (API / MetaTrader 5)",
      "Exécution stratégies (MA crossover, RSI, LLM)",
      "Validation par Risk Manager (kill switch, stop-loss)",
      "Backtesting sur données historiques",
      "Monitoring temps réel via WebSocket",
    ],
    aiApproach:
      "Stratégies hybrides : règles classiques (MA, RSI, breakout) + trading discrétionnaire LLM (OpenAI/Anthropic/Gemini). Paper trading par défaut.",
    screenshots: [],
    results: [],
    challenges: [],
    learnings: [],
  },

  // ── 04  Maroc Finance RAG ──
  {
    slug: "maroc-finance-rag",
    index: "04",
    title: "BVC-RAG — Assistant Bourse de Casablanca",
    category: "RAG · NLP · FINTECH",
    description:
      "Assistant RAG Q&A sur la Bourse de Casablanca avec routeur intelligent : questions qualitatives → RAG vectoriel, questions numériques → SQL, questions mixtes → les deux. Citations exactes (document + page).",
    technologies: [
      "Python",
      "FastAPI",
      "Qdrant",
      "BGE-M3",
      "Ollama",
      "Streamlit",
      "RAGAS",
      "SQLite",
    ],
    architecture: {
      type: "multimodal",
      source: "Question",
      branches: [
        { label: "Qualitatif", model: "RAG / Qdrant" },
        { label: "Numérique", model: "SQL" },
      ],
      target: "Réponse + Sources",
    },
    github: "https://github.com/1uxor/maroc-finance-rag",
    demo: null,
    overview:
      "Système RAG multilingue (FR/AR) pour répondre aux questions sur les sociétés cotées à la Bourse de Casablanca, avec reranking et évaluation RAGAS.",
    problem:
      "Rendre accessibles les documents financiers de la Bourse de Casablanca via un assistant qui cite ses sources et refuse de répondre quand il ne sait pas.",
    dataPipeline: [
      "Indexation documents financiers dans Qdrant",
      "Embeddings multilingues BGE-M3",
      "Routage intelligent (RAG / SQL / hybride)",
      "Reranking BGE-reranker-v2-m3",
      "Génération de réponse avec citations",
    ],
    aiApproach:
      "RAG avec embeddings BGE-M3 multilingues, reranker pour la pertinence, routeur LLM pour dispatcher vers la bonne source de données.",
    screenshots: [],
    results: [],
    challenges: [],
    learnings: [],
  },

  // ── 05  Meteo Pipeline ──
  {
    slug: "meteo-pipeline",
    index: "05",
    title: "Météo Pipeline — Architecture Medallion",
    category: "DATA ENGINEERING",
    description:
      "Pipeline data engineering complet avec architecture medallion (bronze/silver/gold) collectant les données météo horaires de 5 villes marocaines, orchestré par Airflow avec dashboard Streamlit.",
    technologies: [
      "Python",
      "Apache Airflow",
      "PostgreSQL",
      "DuckDB",
      "Parquet",
      "Streamlit",
      "Docker",
    ],
    architecture: {
      type: "linear",
      nodes: [
        "Open-Meteo API",
        "Bronze (raw)",
        "Silver (clean)",
        "Gold (analytics)",
        "Streamlit Dashboard",
      ],
    },
    github: "https://github.com/1uxor/meteo-pipeline",
    demo: null,
    overview:
      "Pipeline ETL journalier suivant l'architecture medallion : couche bronze (données brutes JSON), silver (nettoyage, typage), gold (agrégations analytiques). Backfill automatique.",
    problem:
      "Mettre en place une architecture de données moderne et reproductible pour la collecte et l'analyse de données météorologiques.",
    dataPipeline: [
      "Collecte API Open-Meteo (5 villes, horaire)",
      "Stockage bronze dans PostgreSQL",
      "Transformation silver avec DuckDB + Parquet",
      "Agrégation gold pour analytics",
      "Visualisation Streamlit interactive",
    ],
    aiApproach: null,
    screenshots: [],
    results: [],
    challenges: [],
    learnings: [],
  },

  // ── 06  Big Data Anomaly Detection ──
  {
    slug: "big-data-anomaly-detection",
    index: "06",
    title: "Détection d'anomalies Big Data",
    category: "BIG DATA · DATA ENGINEERING",
    description:
      "Système Big Data archivant des transactions commerciales via Kafka, stockées dans HDFS, avec 6 jobs MapReduce enchaînés pour détecter des anomalies statistiques (mean + 3σ).",
    technologies: [
      "Java",
      "Apache Kafka",
      "Hadoop HDFS",
      "MapReduce",
      "Docker",
      "Power BI",
      "JUnit",
    ],
    architecture: {
      type: "linear",
      nodes: [
        "Kafka Producer",
        "HDFS Storage",
        "MapReduce Jobs (×6)",
        "Anomaly Detection",
        "Reports / Power BI",
      ],
    },
    github: "https://github.com/1uxor/Systme-Big-Data-de-Dtection-des-Anomalies-dans-les-Transactions-Commerciales",
    demo: null,
    overview:
      "Pipeline Big Data complet : ingestion Kafka, stockage HDFS, chaîne de 6 jobs MapReduce calculant statistiques par client/catégorie/période, puis détection d'anomalies par seuils statistiques.",
    problem:
      "Identifier automatiquement des transactions anormales dans un flux massif de données commerciales.",
    dataPipeline: [
      "Génération et ingestion via Kafka (KRaft)",
      "Archivage distribué HDFS",
      "MapReduce : stats par client, catégorie, période",
      "Détection anomalies (mean + 3σ, volume, variation >50%)",
      "Export CSV / rapports Power BI",
    ],
    aiApproach:
      "Détection statistique d'anomalies : montants inhabituels (mean + 3σ), clients à volume élevé, variations périodiques >50%.",
    screenshots: [],
    results: [],
    challenges: [],
    learnings: [],
  },

  // ── 07  Pipeline Crypto ──
  {
    slug: "pipeline-donnees-crypto",
    index: "07",
    title: "Pipeline de données crypto",
    category: "DATA ENGINEERING · ML",
    description:
      "Pipeline de données basé sur l'API Binance permettant de collecter, traiter, stocker et analyser des données OHLCV dans TimescaleDB, orchestré par Airflow.",
    technologies: [
      "Python",
      "Apache Airflow",
      "TimescaleDB",
      "ccxt",
      "Docker",
      "pgAdmin",
    ],
    architecture: {
      type: "linear",
      nodes: [
        "Binance API",
        "ccxt Ingestion",
        "Airflow",
        "TimescaleDB",
        "Analytics",
      ],
    },
    github: "https://github.com/1uxor/Crypto_project",
    demo: null,
    overview:
      "Flux de données de marché crypto (BTC/USDT, ETH/USDT) conçu autour de l'ingestion, de l'orchestration et du stockage time-series.",
    problem:
      "Structurer des données de marché crypto en temps réel pour les rendre exploitables pour l'analyse et la modélisation.",
    dataPipeline: [
      "Collecte OHLCV via ccxt (Binance)",
      "Orchestration avec Airflow",
      "Stockage time-series TimescaleDB",
      "Administration pgAdmin",
    ],
    aiApproach: null,
    screenshots: [],
    results: [],
    challenges: [],
    learnings: [],
  },

  // ── 08  Fake News Detection ──
  {
    slug: "detection-multimodale-fake-news",
    index: "08",
    title: "Détection multimodale des Fake News",
    category: "NLP · COMPUTER VISION · DEEP LEARNING",
    description:
      "Système de détection de fausses informations combinant analyse textuelle NLP (BERT) et analyse d'images (CNN) pour une classification unifiée.",
    technologies: ["PyTorch", "BERT", "CNN", "NLP", "Scikit-learn", "Flask"],
    architecture: {
      type: "multimodal",
      source: "Article",
      branches: [
        { label: "Texte", model: "BERT" },
        { label: "Image", model: "CNN" },
      ],
      target: "Classification",
    },
    github: null,
    demo: null,
    overview:
      "Architecture multimodale qui rapproche les signaux sémantiques du texte et les caractéristiques visuelles de l'image.",
    problem:
      "Analyser conjointement le contenu textuel et visuel d'un article pour produire une classification unifiée.",
    dataPipeline: [
      "Préparation du texte et des images",
      "Encodage séparé des deux modalités",
      "Fusion des représentations",
      "Exposition de l'inférence via Flask",
    ],
    aiApproach:
      "BERT traite le texte tandis qu'un CNN analyse l'image ; leurs représentations alimentent ensuite la classification.",
    screenshots: [],
    results: [],
    challenges: [],
    learnings: [],
  },

  // ── 09  PFA Chatbot RAG ──
  {
    slug: "pfa-chatbot-rag",
    index: "09",
    title: "Chatbot juridique RAG — Odoo",
    category: "RAG · LLM · ERP",
    description:
      "Module Odoo implémentant un chatbot juridique avec interface WhatsApp-style, RAG sur une base de connaissances légale et historique de conversation. Utilise Google Gemini.",
    technologies: [
      "Python",
      "Odoo",
      "sentence-transformers",
      "Google Gemini",
      "XML Views",
      "SCSS",
    ],
    architecture: {
      type: "linear",
      nodes: [
        "User Query",
        "Embeddings",
        "Knowledge Base",
        "RAG Retrieval",
        "Gemini LLM",
        "Response",
      ],
    },
    github: "https://github.com/1uxor/PFA_Chatbot_RAG",
    demo: null,
    overview:
      "Chatbot IA intégré dans Odoo avec RAG sur documents juridiques, conversation persistante et interface utilisateur inspirée de WhatsApp.",
    problem:
      "Fournir un assistant juridique intelligent intégré dans l'ERP de l'entreprise, capable de répondre à partir d'une base documentaire légale.",
    dataPipeline: [
      "Indexation de la base juridique",
      "Embeddings sentence-transformers",
      "Retrieval + reranking",
      "Génération de réponse via Gemini",
      "Historique de conversation persistant",
    ],
    aiApproach:
      "RAG classique avec sentence-transformers pour les embeddings et Google Gemini comme LLM de génération.",
    screenshots: [],
    results: [],
    challenges: [],
    learnings: [],
  },

  // ── 10  Sel3ti ──
  {
    slug: "sel3ti",
    index: "10",
    title: "Sel3ti — SaaS Gestion d'inventaire",
    category: "FULL-STACK · SAAS",
    description:
      "Prototype SaaS multi-organisation pour la gestion d'inventaire, équipements et locations au Maroc. RBAC, stock sérialisé, dashboard analytique, trilingue (FR/AR/EN).",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "Zod",
    ],
    architecture: {
      type: "linear",
      nodes: [
        "Next.js Frontend",
        "TanStack Query",
        "FastAPI",
        "SQLAlchemy / Alembic",
        "PostgreSQL",
      ],
    },
    github: "https://github.com/1uxor/sl3ti",
    demo: null,
    overview:
      "Application SaaS complète avec gestion des stocks (entrées, sorties, transferts), suivi d'équipements sérialisés, gestion de locations avec contrôle de chevauchement, et dashboard Recharts.",
    problem:
      "Fournir aux petites entreprises marocaines un outil de gestion d'inventaire moderne, multi-organisation et multilingue.",
    dataPipeline: [
      "Frontend Next.js avec TanStack Query",
      "API FastAPI avec validation Pydantic/Zod",
      "ORM SQLAlchemy 2 + migrations Alembic",
      "Transactions PostgreSQL avec locking",
      "Import/Export CSV, rapports de stock",
    ],
    aiApproach: null,
    screenshots: [],
    results: [],
    challenges: [],
    learnings: [],
  },

  // ── 11  PharmaNear ──
  {
    slug: "pharmanear",
    index: "11",
    title: "PharmaNear — Pharmacies de garde",
    category: "MOBILE · REACT NATIVE",
    description:
      "Application mobile de recherche de pharmacies au Maroc : pharmacies à proximité (OpenStreetMap), pharmacies de garde, catalogue CNOPS. Trilingue avec support RTL arabe.",
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "OpenStreetMap",
      "Geoapify",
      "i18next",
    ],
    architecture: {
      type: "linear",
      nodes: [
        "User Location",
        "Overpass API",
        "Geoapify",
        "CNOPS Data",
        "Map View",
      ],
    },
    github: "https://github.com/1uxor/pharma_project",
    demo: null,
    overview:
      "App mobile multi-source : données OpenStreetMap pour les pharmacies, API Geoapify pour le géocodage, référentiel CNOPS pour les médicaments. Badges de confiance (vérifié/communauté/déclaré).",
    problem:
      "Permettre aux utilisateurs marocains de trouver rapidement les pharmacies de garde et à proximité, avec des données fiables.",
    dataPipeline: [
      "Géolocalisation utilisateur",
      "Requête Overpass API (pharmacies OSM)",
      "Géocodage Geoapify + fallback Nominatim",
      "Catalogue médicaments CNOPS",
      "Affichage carte + favoris AsyncStorage",
    ],
    aiApproach: null,
    screenshots: [],
    results: [],
    challenges: [],
    learnings: [],
  },

  // ── 12  Veille financière ──
  {
    slug: "pipeline-veille-financiere",
    index: "12",
    title: "Pipeline de veille financière",
    category: "AI AUTOMATION · DATA",
    description:
      "Workflow automatisé de collecte, traitement et génération d'alertes à partir de données financières provenant d'API et de flux RSS.",
    technologies: ["n8n", "Python", "REST API", "PostgreSQL", "Telegram API"],
    architecture: {
      type: "linear",
      nodes: [
        "API / RSS",
        "Collection",
        "Processing",
        "PostgreSQL",
        "Rules / Analysis",
        "Telegram Alerts",
      ],
    },
    github: null,
    demo: null,
    overview:
      "Workflow d'automatisation qui centralise des sources financières et transforme leur contenu en alertes ciblées.",
    problem:
      "Réduire la collecte manuelle d'informations financières provenant de sources hétérogènes.",
    dataPipeline: [
      "Collecte depuis API et flux RSS",
      "Traitement et normalisation",
      "Persistance PostgreSQL",
      "Application de règles d'analyse",
      "Diffusion via Telegram API",
    ],
    aiApproach: null,
    screenshots: [],
    results: [],
    challenges: [],
    learnings: [],
  },

  // ── 13  Bulk Mailer ──
  {
    slug: "bulk-mailer-ai",
    index: "13",
    title: "Bulk Mailer — Outreach IA",
    category: "LLM · AUTOMATION",
    description:
      "Outil d'envoi d'emails personnalisés en masse : mode IA (analyse du destinataire + génération LLM du corps) et mode cold email classique. Interface Flask avec suivi des envois.",
    technologies: [
      "Python",
      "Flask",
      "OpenAI API",
      "SMTP",
      "Jinja2",
    ],
    architecture: {
      type: "linear",
      nodes: [
        "Recipients List",
        "LLM Analysis",
        "Email Generation",
        "SMTP Send",
        "Tracking",
      ],
    },
    github: "https://github.com/1uxor/first_cdi",
    demo: null,
    overview:
      "Deux modes d'envoi : le mode IA analyse chaque destinataire et génère un email personnalisé via LLM, le mode cold email envoie un template unique. Logging et tracking intégrés.",
    problem:
      "Automatiser l'envoi de candidatures personnalisées tout en maintenant un ton adapté à chaque destinataire.",
    dataPipeline: [
      "Import liste de destinataires",
      "Analyse du profil par LLM (mode IA)",
      "Génération du corps d'email personnalisé",
      "Envoi SMTP avec templates Jinja2",
      "Suivi des envois via Flask",
    ],
    aiApproach:
      "LLM (OpenAI-compatible) pour analyser le profil de chaque destinataire et générer un email sur mesure.",
    screenshots: [],
    results: [],
    challenges: [],
    learnings: [],
  },

  // ── 14  Delhivery Logistics ──
  {
    slug: "delhivery-logistics",
    index: "14",
    title: "Delhivery — Optimisation logistique",
    category: "DATA ANALYSIS · BI",
    description:
      "Analyse BI des données de livraison Delhivery : nettoyage, analyse d'efficacité des trajets, KPIs de performance et dashboards géospatiaux Power BI / Tableau.",
    technologies: [
      "Python",
      "pandas",
      "Jupyter",
      "Power BI",
      "Tableau",
    ],
    architecture: {
      type: "linear",
      nodes: [
        "Raw Data",
        "Cleaning",
        "EDA",
        "KPIs",
        "Dashboards",
      ],
    },
    github: "https://github.com/1uxor/Delhivery-Logistics-Optimization",
    demo: null,
    overview:
      "Projet Business Intelligence analysant les données de livraison de Delhivery pour identifier des leviers d'optimisation logistique.",
    problem:
      "Extraire des insights actionnables à partir de données de livraison pour améliorer l'efficacité des trajets.",
    dataPipeline: [
      "Nettoyage et prétraitement des données",
      "EDA et analyse de corrélations",
      "Calcul des KPIs de performance",
      "Dashboards géospatiaux interactifs",
    ],
    aiApproach: null,
    screenshots: [],
    results: [],
    challenges: [],
    learnings: [],
  },

  // ── 15  SpaceX Capstone ──
  {
    slug: "spacex-capstone",
    index: "15",
    title: "SpaceX — Prédiction d'atterrissage",
    category: "DATA SCIENCE · ML",
    description:
      "Projet capstone IBM : analyse des lancements SpaceX, web scraping, analyse géospatiale des sites de lancement, prédiction ML du succès d'atterrissage et dashboard Plotly Dash.",
    technologies: [
      "Python",
      "scikit-learn",
      "Plotly Dash",
      "Folium",
      "SQL",
      "BeautifulSoup",
    ],
    architecture: {
      type: "linear",
      nodes: [
        "Web Scraping",
        "SQL Analysis",
        "Geospatial (Folium)",
        "ML Prediction",
        "Dash Dashboard",
      ],
    },
    github: "https://github.com/1uxor/data_capston_proj",
    demo: null,
    overview:
      "Analyse complète des données de lancement SpaceX : collecte par scraping, EDA, analyse SQL, visualisation géospatiale et modèle de prédiction de succès d'atterrissage.",
    problem:
      "Prédire si le premier étage d'une fusée SpaceX réussira son atterrissage en utilisant les données historiques.",
    dataPipeline: [
      "Collecte via web scraping (BeautifulSoup)",
      "Analyse SQL des données de lancement",
      "Visualisation géospatiale Folium",
      "Entraînement modèle ML (scikit-learn)",
      "Dashboard interactif Plotly Dash",
    ],
    aiApproach:
      "Classification ML pour prédire le succès d'atterrissage à partir des caractéristiques de lancement.",
    screenshots: [],
    results: [],
    challenges: [],
    learnings: [],
  },

  // ── 16  Gestion Centre de Formation ──
  {
    slug: "gestion-centre-formation",
    index: "16",
    title: "Gestion Centre de Formation",
    category: "FULL-STACK · WEB",
    description:
      "Application web de gestion d'un centre de formation : inscriptions, planning, suivi des formations et des stagiaires.",
    technologies: [
      "JavaScript",
      "Node.js",
      "HTML/CSS",
    ],
    architecture: {
      type: "linear",
      nodes: [
        "Frontend",
        "API",
        "Database",
        "Admin Panel",
      ],
    },
    github: "https://github.com/1uxor/Gestion_Centre_De_Formation",
    demo: null,
    overview:
      "Application web pour gérer les opérations d'un centre de formation : gestion des formations, inscriptions des stagiaires et suivi administratif.",
    problem:
      "Digitaliser la gestion administrative d'un centre de formation.",
    dataPipeline: [
      "Interface de gestion des formations",
      "Inscription et suivi des stagiaires",
      "Administration et reporting",
    ],
    aiApproach: null,
    screenshots: [],
    results: [],
    challenges: [],
    learnings: [],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
