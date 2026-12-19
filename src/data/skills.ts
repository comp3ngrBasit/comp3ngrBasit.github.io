export type Level = "Fluent" | "Experienced" | "Familiar";

export interface SkillGroup {
  id: string;
  title: string;
  blurb: string;
  skills: { name: string; level: Level }[];
}

/** Levels as set by Abdul Basit. */
export const skillGroups: SkillGroup[] = [
  {
    id: "ai-llm",
    title: "AI / LLM",
    blurb: "LLM applications, agents and the context around them.",
    skills: [
      { name: "LLM Integration", level: "Fluent" },
      { name: "Prompt Engineering", level: "Fluent" },
      { name: "RAG Pipelines", level: "Experienced" },
      { name: "Agentic AI Frameworks", level: "Experienced" },
      { name: "Context Engineering", level: "Experienced" },
      { name: "Multi-Agent Systems", level: "Experienced" },
      { name: "Tool-Using Agents", level: "Experienced" },
      { name: "Fine-tuning (QLoRA / LoRA)", level: "Experienced" },
      { name: "MCP / Tool Protocols", level: "Experienced" },
      { name: "Vector Databases", level: "Experienced" },
      { name: "AI Governance", level: "Experienced" },
      { name: "LangChain / LlamaIndex", level: "Familiar" },
    ],
  },
  {
    id: "llm-ops",
    title: "LLM Ops",
    blurb: "Serving, routing and evaluating models in practice.",
    skills: [
      { name: "Local LLM Deployment", level: "Experienced" },
      { name: "OpenAI / Anthropic APIs", level: "Experienced" },
      { name: "Embeddings", level: "Experienced" },
      { name: "Structured Outputs / Function Calling", level: "Experienced" },
      { name: "LiteLLM / Model Routing", level: "Experienced" },
      { name: "Streaming Responses", level: "Experienced" },
      { name: "Evaluation & Observability", level: "Familiar" },
      { name: "NLP", level: "Familiar" },
      { name: "Ollama", level: "Familiar" },
    ],
  },
  {
    id: "languages",
    title: "Languages",
    blurb: "Day-to-day languages and the ones used for systems work.",
    skills: [
      { name: "Python", level: "Fluent" },
      { name: "JavaScript", level: "Fluent" },
      { name: "HTML / CSS", level: "Fluent" },
      { name: "TypeScript", level: "Experienced" },
      { name: "Rust", level: "Experienced" },
      { name: "PHP", level: "Experienced" },
      { name: "C++", level: "Familiar" },
      { name: "C", level: "Familiar" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    blurb: "APIs and services behind the dashboards.",
    skills: [
      { name: "Flask", level: "Fluent" },
      { name: "REST APIs", level: "Fluent" },
      { name: "FastAPI", level: "Experienced" },
      { name: "Node.js", level: "Experienced" },
      { name: "Express", level: "Experienced" },
      { name: "Axum (Rust)", level: "Experienced" },
      { name: "WebSockets", level: "Experienced" },
      { name: "Laravel", level: "Experienced" },
      { name: "Supabase", level: "Familiar" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    blurb: "Interfaces for operators and decision-makers.",
    skills: [
      { name: "React", level: "Fluent" },
      { name: "Tailwind CSS", level: "Fluent" },
      { name: "Next.js", level: "Experienced" },
      { name: "React Native", level: "Experienced" },
      { name: "Bootstrap", level: "Experienced" },
      { name: "Monaco Editor", level: "Experienced" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    blurb: "Where the data lives.",
    skills: [
      { name: "MySQL", level: "Fluent" },
      { name: "MongoDB", level: "Experienced" },
      { name: "SQLite", level: "Experienced" },
      { name: "Redis", level: "Familiar" },
    ],
  },
  {
    id: "devops",
    title: "DevOps",
    blurb: "Shipping and repeating.",
    skills: [
      { name: "Docker", level: "Experienced" },
      { name: "GitHub Actions", level: "Experienced" },
    ],
  },
  {
    id: "vision",
    title: "Vision / ML",
    blurb: "Perception models.",
    skills: [
      { name: "YOLO", level: "Experienced" },
      { name: "OpenCV", level: "Familiar" },
    ],
  },
];

/** Technologies used in the published repositories and CVs (verified). */
export const capabilityGroups = [
  {
    title: "AI & Machine Learning",
    items: ["Python", "scikit-learn", "XGBoost", "LightGBM", "CatBoost", "PyTorch", "TensorFlow", "YOLO", "Transformers", "Prophet", "PyMC", "SHAP", "Optuna"],
    note: "Used across MMA Fight Intelligence, Energy Grid, Urban Mobility and SCIP.",
  },
  {
    title: "Data Engineering",
    items: ["SQL", "pandas", "NumPy", "Polars", "PySpark", "Apache Spark", "Hadoop", "Apache Kafka", "Flink", "Airflow", "Dagster", "dbt", "Snowflake", "BigQuery", "Redshift", "Delta Lake", "Apache Iceberg", "PostgreSQL / PostGIS", "DuckDB", "Azure Data Factory", "Azure Databricks", "Azure SQL"],
    note: "Spark, Kafka, warehouses and lakes from PTCL; Azure stack from Huawei; dbt, DuckDB and PostGIS from portfolio platforms.",
  },
  {
    title: "AI & Automation",
    items: ["LLM APIs", "RAG", "MCP", "LangChain", "LangGraph", "n8n", "Make.com", "ChromaDB", "Webhooks", "REST APIs"],
    note: "SCIP copilot, n8n approval workflows, Warehouse RAG chatbot, Persona Clone.",
  },
  {
    title: "Optimisation & OR",
    items: ["OR-Tools", "PuLP / MILP", "Metaheuristics (Mealpy)", "Vehicle routing (VROOM)", "Queueing theory", "Simulation"],
    note: "Supply-chain and logistics projects.",
  },
  {
    title: "MLOps & Deployment",
    items: ["MLflow", "FastAPI", "Docker", "Docker Compose", "Kubernetes", "GitHub Actions", "Streamlit", "Jenkins (CI/CD)", "Grafana", "Prometheus"],
    note: "Every flagship ships as a containerised API plus dashboard.",
  },
  {
    title: "Testing & Quality",
    items: ["Selenium WebDriver", "Postman", "pytest", "Vitest", "Playwright", "OWASP Top 10", "Jira"],
    note: "Huawei QA automation and the Enterprise QA & Security Auditor.",
  },
  {
    title: "Visualisation",
    items: ["Power BI", "Plotly", "Matplotlib", "Tableau", "MapLibre", "Leaflet"],
    note: "Operational dashboards and maps.",
  },
  {
    title: "Telecom",
    items: ["LTE / 5G deployment", "RFI · ATP · QC/DQC", "OSS", "KPI monitoring", "Outage & MOP execution"],
    note: "RF implementation and network automation at Huawei.",
  },
];
