import type { TrackId } from "./types";

/** The one CV offered everywhere on the site (in /public/cv). */
export const CV = "Abdul-Basit-CV.pdf";

export interface Track {
  id: TrackId;
  title: string;
  role: string;
  headline: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  /** File in /public/cv. Set to undefined to hide the download on this track. */
  cv?: string;
  skills: string[];
}

export const tracks: Track[] = [
  {
    id: "ai-ml-engineer",
    title: "AI / ML Engineering",
    role: "AI/ML Engineer",
    headline: "Machine learning systems, evaluated honestly and shipped as services.",
    intro:
      "From YOLO pose tracking and Transformer sequence models to gradient-boosted forecasters with SHAP explanations: models trained on held-out time periods, compared with real baselines and served through FastAPI, React and Streamlit in Docker. At Huawei this meant ML pipelines for telecom data — anomaly detection, forecasting, regression and clustering.",
    seoTitle: "AI/ML Engineer Portfolio — Machine Learning Projects",
    seoDescription:
      "AI/ML engineer portfolio of Abdul Basit: computer vision, time-series forecasting, Transformer and XGBoost models, MLflow and FastAPI, with verified results.",
    cv: CV,
    skills: ["Python", "PyTorch", "TensorFlow", "scikit-learn", "XGBoost", "LightGBM", "YOLO", "SHAP", "MLflow", "FastAPI", "Docker"],
  },
  {
    id: "data-engineer",
    title: "Data Engineering",
    role: "Data Engineer",
    headline: "Pipelines that turn raw operational data into tested, modelled, scheduled outputs.",
    intro:
      "Batch and streaming platforms at PTCL — Spark, Kafka, Airflow, Snowflake/BigQuery/Redshift warehouses and cloud data lakes — then Azure Data Factory and Databricks pipelines at Huawei, plus open portfolio platforms built on dbt, DuckDB, PostgreSQL/PostGIS and Airflow — with incremental ingestion, data tests, SCD-2 snapshots, validation and lineage.",
    seoTitle: "Data Engineer Portfolio — Pipelines, dbt, Airflow, Azure",
    seoDescription:
      "Data engineer portfolio of Abdul Basit: Azure Data Factory, Databricks, PySpark, dbt, DuckDB, Airflow and PostgreSQL pipelines with validation and testing.",
    cv: CV,
    skills: ["SQL", "PySpark", "Apache Spark", "Apache Kafka", "Airflow", "dbt", "Snowflake", "BigQuery", "Redshift", "Azure Data Factory", "Azure Databricks", "PostgreSQL", "Docker", "Power BI"],
  },
  {
    id: "ai-automation",
    title: "AI Automation & Agents",
    role: "AI Automation Engineer",
    headline: "LLM agents and workflows that act on business data, with humans in the loop.",
    intro:
      "RAG copilots, n8n approval workflows, conversational agents with medical-escalation rules, MCP integrations and reusable agent skills — designed so that automation is auditable and escalates when it should.",
    seoTitle: "AI Automation Engineer & AI Agent Developer Portfolio",
    seoDescription:
      "AI automation and agent projects by Abdul Basit: RAG copilots, n8n workflows, MCP, LLM fine-tuning, prompt engineering and agent skills.",
    cv: CV,
    skills: ["LLM integration", "RAG", "Prompt engineering", "MCP", "n8n", "LangChain", "OpenAI / Anthropic APIs", "Vector databases", "FastAPI"],
  },
  {
    id: "supply-chain",
    title: "Supply Chain & Operations Analytics",
    role: "Supply Chain Data Scientist",
    headline: "Forecasts that become decisions: inventory, suppliers, routes and networks.",
    intro:
      "Thirteen supply-chain and logistics projects: demand forecasting, inventory policy, supplier risk, procurement automation, vehicle routing, queueing analysis, network design with MILP and OR-Tools, and warehouse intelligence — each reported against a baseline.",
    seoTitle: "Supply Chain AI & Optimization Portfolio",
    seoDescription:
      "Supply chain AI portfolio: demand forecasting, inventory optimization, OR-Tools, vehicle routing, MILP network design and warehouse analytics by Abdul Basit.",
    cv: CV,
    skills: ["Demand forecasting", "Inventory optimisation", "OR-Tools", "PuLP / MILP", "Prophet", "LightGBM", "Queueing theory", "Vehicle routing", "Streamlit"],
  },
  {
    id: "telecom",
    title: "Telecom Automation & RF Engineering",
    role: "Telecom Automation Engineer",
    headline: "LTE/5G rollout experience combined with Python automation and KPI analytics.",
    intro:
      "At Huawei's Global Service Center: RF site installation, commissioning, RFI, ATP and QC for LTE/5G deployments, outage and MOP execution — and the automation side of the same networks: Python and SQL performance analysis, KPI monitoring tools and Power BI network-health dashboards.",
    seoTitle: "Telecom Automation & RF Implementation Engineer",
    seoDescription:
      "Telecom automation and RF engineering experience at Huawei: LTE/5G rollout, RFI, ATP, QC, Python and SQL KPI automation and Power BI network dashboards.",
    cv: CV,
    skills: ["LTE / 5G deployment", "RFI · ATP · QC/DQC", "Outage & MOP execution", "OSS", "Python", "SQL", "Power BI", "KPI monitoring"],
  },
  {
    id: "qa-automation",
    title: "QA & Test Automation",
    role: "QA Automation Engineer",
    headline: "Evidence-based testing: functional, API, security and regression.",
    intro:
      "Selenium functional and regression suites and Postman/Python API testing at Huawei, plus an open AI agent skill that runs OWASP-aligned QA and security audits with a production-readiness verdict.",
    seoTitle: "QA Automation Engineer Portfolio — Selenium, API, OWASP",
    seoDescription:
      "QA automation portfolio of Abdul Basit: Selenium, Postman and Python API testing, OWASP Top 10 security audits and test reporting.",
    cv: CV,
    skills: ["Selenium WebDriver", "Postman", "Python", "API testing", "OWASP Top 10", "Jira", "Jenkins (CI/CD)", "Playwright"],
  },
];

export const trackById = Object.fromEntries(tracks.map((t) => [t.id, t])) as Record<TrackId, Track>;
