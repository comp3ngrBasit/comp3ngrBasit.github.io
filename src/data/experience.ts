import type { TrackId } from "./types";

export interface WorkStream {
  id: string;
  title: string;
  tracks: TrackId[];
  bullets: string[];
}

export interface Role {
  id: string;
  title: string;
  org: string;
  location: string;
  type?: string;
  start: string;
  end: string;
  summary?: string;
  streams?: WorkStream[];
  bullets?: string[];
  highlights?: string[];
  /** Technologies used in the role. */
  stack?: string[];
  /** Career-track pages this role (without work streams) appears on. */
  tracks?: TrackId[];
}

/** Source: Abdul Basit's CVs (Dec 2026) and confirmations given while building this site. */
export const roles: Role[] = [
  {
    id: "huawei",
    title: "AI Automation Engineer",
    org: "Huawei Pakistan — Global Service Center (GSC)",
    location: "Islamabad, Pakistan",
    start: "Aug 2024",
    end: "Present",
    summary:
      "Automation, machine learning and data work for telecom operations at Huawei's Global Service Center, alongside LTE/5G network rollout and quality activities.",
    streams: [
      {
        id: "ai-automation",
        title: "AI & ML automation",
        tracks: ["ai-ml-engineer", "ai-automation"],
        bullets: [
          "Built ML pipelines in Python for telecom data automation and processing.",
          "Developed Python and SQL data pipelines for model training and feature engineering.",
          "Implemented ML models for anomaly detection, forecasting, regression and clustering.",
          "Applied generative AI, LLMs, prompt engineering and RAG to automate workflows.",
          "Built automated data validation and preprocessing pipelines for ML workflows.",
          "Created dashboards for real-time AI model monitoring and analytics.",
        ],
      },
      {
        id: "data-engineering",
        title: "Data engineering",
        tracks: ["data-engineer"],
        bullets: [
          "Developed Azure Data Factory pipelines for batch and incremental data loads.",
          "Built Azure Databricks notebooks using PySpark and SQL for data transformation.",
          "Developed Azure SQL queries, tables and stored procedures for data processing.",
          "Integrated data from APIs, Logic Apps and Azure Function Apps.",
          "Implemented data validation checks and monitored pipeline health.",
          "Supported Power BI dataset refreshes and data-model maintenance.",
        ],
      },
      {
        id: "network-automation",
        title: "Network automation & QA",
        tracks: ["telecom", "qa-automation"],
        bullets: [
          "Automated LTE/5G network performance analysis using Python and SQL.",
          "Developed automation tools for network data validation, reporting and KPI monitoring.",
          "Developed Selenium-based automation tests for functional and regression testing.",
          "Performed API automation testing using Postman and Python.",
          "Created Power BI (Data Fab) dashboards for real-time network health, traffic trends and performance insights.",
        ],
      },
      {
        id: "rf-implementation",
        title: "RF implementation & rollout",
        tracks: ["telecom"],
        bullets: [
          "Managed RF site installation, commissioning and telecom rollout activities.",
          "Conducted RFI, ATP, QC/DQC and site acceptance for LTE/5G network deployments.",
          "Coordinated outage implementation, MOP execution and rollback during maintenance windows.",
          "Worked with cross-functional teams to deliver site integration and network acceptance on time.",
          "Monitored post-implementation network performance and resolved rollout escalations.",
        ],
      },
    ],
    highlights: [
      "8+ Starbeen Awards",
      "Telecom KPI dashboards for Saudi Zain with approximately $60,000 in annual savings",
      "Automation workflows saving up to 40 hours",
      "Member of the code review committee",
    ],
  },
  {
    id: "mindrift",
    title: "AI-ML Engineer",
    org: "Mindrift",
    location: "Remote",
    type: "Part-time",
    tracks: ["ai-ml-engineer", "ai-automation"],
    start: "Mar 2026",
    end: "Aug 2026",
    bullets: [
      "Built ML pipelines in Python for automation and data processing.",
      "Developed Python and SQL data pipelines for model training and feature engineering.",
      "Implemented ML models for anomaly detection, forecasting, regression and clustering.",
      "Applied generative AI, LLMs, prompt engineering and RAG for automation.",
      "Built automated data validation and preprocessing pipelines for ML workflows.",
      "Created dashboards for real-time AI model monitoring and analytics.",
    ],
  },
  {
    id: "ptcl",
    title: "Data Engineer",
    org: "Pakistan Telecommunication Company Limited (PTCL)",
    location: "Attock, Pakistan",
    start: "Jan 2023",
    end: "Jan 2024",
    tracks: ["data-engineer"],
    summary:
      "Batch and streaming data platforms: ingestion, transformation, warehousing, orchestration, data quality and the analytical layer behind business dashboards.",
    bullets: [
      "Designed and maintained end-to-end ETL/ELT pipelines loading millions of records from structured and unstructured sources.",
      "Processed large datasets with Apache Spark and PySpark, optimising transformations to cut processing time.",
      "Built and maintained data warehouses (Snowflake, BigQuery, Redshift) with star and snowflake schemas, fact and dimension tables.",
      "Developed real-time streaming pipelines with Apache Kafka for continuously generated operational data.",
      "Built data lakes and cloud pipelines on AWS, Azure and GCP storage, compute and orchestration services.",
      "Orchestrated workflows in Apache Airflow with scheduling, dependencies, retries and failure handling.",
      "Tuned SQL and databases through indexing, partitioning, query rewrites and execution-plan analysis.",
      "Implemented automated data-quality checks for missing values, duplicates, schema mismatches and anomalies.",
      "Integrated enterprise platforms through Python REST API, webhook and connector pipelines.",
      "Shipped pipelines with Git, Docker and GitHub Actions CI/CD, with monitoring, logging and alerting for failures and delays.",
      "Built the analytical data layers behind Power BI and Tableau dashboards.",
    ],
    stack: [
      "Python", "SQL", "PySpark", "Apache Spark", "Hadoop", "Apache Kafka", "Flink", "Apache Airflow", "Dagster", "AWS", "Azure", "GCP",
      "Snowflake", "BigQuery", "Redshift", "PostgreSQL", "MySQL", "MongoDB", "Delta Lake", "Apache Iceberg", "dbt", "Docker", "Kubernetes",
      "GitHub Actions", "Grafana", "Prometheus", "Power BI", "Tableau",
    ],
  },
  {
    id: "gdsc",
    title: "Data Science Member",
    org: "Google Developer Student Club (GDSC)",
    location: "COMSATS University Islamabad, Attock",
    tracks: ["ai-ml-engineer"],
    start: "Jan 2023",
    end: "Jan 2024",
    bullets: [
      "Designed data-driven models and analytical solutions for real-world business problems.",
      "Developed automated analytical workflows to extract insights from complex datasets.",
      "Built and validated data models in Python for accurate, reliable analysis.",
      "Delivered insights through interactive dashboards and data visualisations.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Science in Computer Engineering",
  school: "COMSATS University Islamabad, Attock Campus",
  location: "Attock, Pakistan",
  start: "Fall 2020",
  end: "Spring 2024",
  project:
    "Final Year Research Project: AI-ML based garbage sorting, hardware–software co-design (YOLOv7, CNN, edge devices).",
};

export const programs = [
  { title: "Buildables Data Science Fellowship", year: "2025" },
  { title: "BWT Data Engineering Internship", year: "2024" },
];

export const certifications = [
  { title: "IBM Data Science Professional Certificate", issuer: "IBM · Coursera" },
  { title: "Image Processing for Engineers", issuer: "MathWorks · Coursera" },
];

/** Personal achievements (kept separate from project metrics). */
export const achievements = [
  { value: 8, prefix: "", suffix: "+", label: "Starbeen Awards", org: "Huawei Pakistan" },
  { value: 60, prefix: "~$", suffix: "K", label: "Annual savings from telecom KPI dashboards", org: "Saudi Zain · Huawei" },
  { value: 40, prefix: "", suffix: " h", label: "Saved by automation workflows (up to)", org: "Huawei Pakistan" },
  { value: 2024, prefix: "", suffix: "", label: "PEC Award winner", org: "Pakistan Engineering Council", plain: true },
];

export const recognitions = [
  "Code review committee member — Huawei Pakistan",
  "Gen AI Competition — 2025",
  "Pakistan Engineering Council (PEC) Award — 2024",
  "Best Organizer & Best Event Manager Awards — 2023, 2024",
];
