export const expertise = [
  {
    index: "01",
    title: "Generative AI",
    icon: "spark",
    skills: [
      "LLM",
      "RAG",
      "AI Agents",
      "LangChain",
      "LangGraph",
      "crewAI",
      "MCP",
      "Hugging Face",
    ],
  },
  {
    index: "02",
    title: "Machine Learning & NLP",
    icon: "brain",
    skills: [
      "Transformers",
      "NLP",
      "Fine-tuning",
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "VLM",
    ],
  },
  {
    index: "03",
    title: "Data Engineering",
    icon: "database",
    skills: [
      "Data Pipelines",
      "Airflow",
      "Kafka",
      "Hadoop",
      "Databricks",
      "Talend",
      "SQL",
    ],
  },
  {
    index: "04",
    title: "AI Production",
    icon: "layers",
    skills: [
      "FastAPI / Flask",
      "React",
      "Docker",
      "Azure",
      "GCP",
      "CI/CD",
      "MLOps",
      "Vector Databases",
    ],
  },
] as const;

export interface Skill {
  name: string;
  logo: string;
}

export interface SkillCategory {
  dir: string;
  title: string;
  skills: Skill[];
  wide?: boolean;
}

export const skillCategories: SkillCategory[] = [
  {
    dir: "ai-datascience",
    title: "AI & Data Science",
    wide: true,
    skills: [
      { name: "LangChain", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/langchain/langchain-original.svg" },
      { name: "Hugging Face", logo: "https://huggingface.co/front/assets/huggingface_logo-noborder.svg" },
      { name: "LangGraph", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/langchain/langchain-original.svg" },
      { name: "crewAI", logo: "https://cdn.simpleicons.org/crewai/white" },
      { name: "RAG", logo: "https://cdn.simpleicons.org/openai/white" },
      { name: "NLP", logo: "https://cdn.simpleicons.org/spacy/white" },
      { name: "Transformers", logo: "https://huggingface.co/front/assets/huggingface_logo-noborder.svg" },
      { name: "MCP", logo: "https://cdn.simpleicons.org/anthropic/white" },
    ],
  },
  {
    dir: "ml-frameworks",
    title: "Machine Learning",
    skills: [
      { name: "PyTorch", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg" },
      { name: "TensorFlow", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg" },
      { name: "Scikit-learn", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg" },
    ],
  },
  {
    dir: "data-engineering",
    title: "Data Engineering & BI",
    skills: [
      { name: "Apache Kafka", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apachekafka/apachekafka-original.svg" },
      { name: "Airflow", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apacheairflow/apacheairflow-original.svg" },
      { name: "Hadoop", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/hadoop/hadoop-original.svg" },
      { name: "Databricks", logo: "https://cdn.simpleicons.org/databricks/white" },
      { name: "Talend", logo: "https://cdn.simpleicons.org/talend/white" },
      { name: "Power BI", logo: "https://cdn.simpleicons.org/powerbi/white" },
      { name: "Tableau", logo: "https://cdn.simpleicons.org/tableau/white" },
    ],
  },
  {
    dir: "development",
    title: "Development",
    skills: [
      { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
      { name: "R", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/r/r-original.svg" },
      { name: "Java", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
      { name: "SQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg" },
      { name: "Flask", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg" },
      { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
    ],
  },
  {
    dir: "databases",
    title: "Databases",
    skills: [
      { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
      { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
      { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" },
      { name: "Oracle", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/oracle/oracle-original.svg" },
      { name: "Qdrant", logo: "https://cdn.simpleicons.org/qdrant/white" },
      { name: "ChromaDB", logo: "https://cdn.simpleicons.org/chroma/white" },
    ],
  },
  {
    dir: "cloud-devops",
    title: "Cloud / DevOps",
    skills: [
      { name: "Azure", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg" },
      { name: "GCP", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg" },
      { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
      { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
      { name: "CI/CD", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/githubactions/githubactions-original.svg" },
      { name: "MLOps", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mlflow/mlflow-original.svg" },
    ],
  },
];

export const marqueeTechnologies = [
  "Python",
  "PyTorch",
  "TensorFlow",
  "Hugging Face",
  "LangChain",
  "LangGraph",
  "RAG",
  "PostgreSQL",
  "Qdrant",
  "Airflow",
  "Kafka",
  "Docker",
  "Azure",
] as const;
