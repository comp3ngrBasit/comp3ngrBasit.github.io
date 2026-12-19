import type { Category, CategoryId } from "./types";

export const categories: Category[] = [
  {
    id: "ai-machine-learning",
    title: "AI & Machine Learning",
    short: "AI & ML",
    eyebrow: "MODEL SYSTEMS",
    motif: "network",
    intro:
      "Machine learning systems evaluated the way they will be used: chronological splits, leakage checks and comparisons against honest baselines. The work spans sequence models for action prediction, gradient-boosted forecasters, metaheuristic optimizers and LLM fine-tuning.",
    seoTitle: "AI & Machine Learning Projects",
    seoDescription:
      "Machine learning projects by Abdul Basit: Transformer action prediction, XGBoost and LightGBM forecasting, LoRA fine-tuning and metaheuristic optimization.",
  },
  {
    id: "data-engineering",
    title: "Data Engineering",
    short: "Data Engineering",
    eyebrow: "PIPELINES & PLATFORMS",
    motif: "layers",
    intro:
      "Data platforms that move raw operational data to modelled, tested and scheduled outputs: dbt marts on DuckDB, PostgreSQL star schemas, Airflow orchestration, incremental ingestion with validation and lineage.",
    seoTitle: "Data Engineering Projects",
    seoDescription:
      "Data engineering portfolio: dbt and DuckDB marts, Airflow-scheduled pipelines, PostgreSQL schemas, data validation and lineage, built by Abdul Basit.",
  },
  {
    id: "data-science",
    title: "Data Science & Analytics",
    short: "Data Science",
    eyebrow: "ANALYSIS & INFERENCE",
    motif: "bars",
    intro:
      "Statistical analysis and predictive modelling on real datasets: energy demand, e-commerce delivery performance, retail analytics and forecasting, with hypothesis testing, Bayesian models and explainability.",
    seoTitle: "Data Science & Analytics Projects",
    seoDescription:
      "Data science projects: energy forecasting with Bayesian models and SHAP, delivery-risk analysis on 172K orders, and SQL and Tableau analytics.",
  },
  {
    id: "ai-automation",
    title: "AI Automation & Agents",
    short: "AI Automation",
    eyebrow: "AGENTS & WORKFLOWS",
    motif: "flow",
    intro:
      "LLM applications and automation that act on business data: RAG copilots, n8n approval workflows, conversational agents with escalation rules, email command centres and reusable agent skills.",
    seoTitle: "AI Automation & AI Agent Projects",
    seoDescription:
      "AI automation and agent projects: RAG copilots, n8n workflows, an omnichannel pharmacy AI receptionist, LLM fine-tuning with MCP integration and Gmail automation.",
  },
  {
    id: "computer-vision",
    title: "Computer Vision",
    short: "Computer Vision",
    eyebrow: "PERCEPTION",
    motif: "pose",
    intro:
      "Vision pipelines from detection to decision: YOLO pose tracking with ByteTrack and BoT-SORT, action recognition, next-move prediction and object counting for operational monitoring.",
    seoTitle: "Computer Vision Projects",
    seoDescription:
      "Computer vision projects: YOLO pose tracking, multi-object tracking, action recognition and next-punch prediction, plus YOLO-based counting for dairy farm queues.",
  },
  {
    id: "supply-chain",
    title: "Supply Chain & Optimization",
    short: "Supply Chain",
    eyebrow: "PLANNING & OPTIMIZATION",
    motif: "network",
    intro:
      "Supply-chain intelligence from forecast to decision: demand forecasting, inventory policy, supplier risk, network design with MILP and OR-Tools, and metaheuristic search, each reported against a baseline.",
    seoTitle: "Supply Chain AI & Optimization Projects",
    seoDescription:
      "Supply chain AI projects: the SCIP platform (ROC-AUC 0.955), demand forecasting, inventory optimization, network design and warehouse location.",
  },
  {
    id: "logistics",
    title: "Logistics & Warehouse Systems",
    short: "Logistics",
    eyebrow: "ROUTING & OPERATIONS",
    motif: "route",
    intro:
      "Operations research for the physical flow of goods: vehicle routing with time windows, dispatch consoles, queueing analysis for packing stations, shift re-planning and warehouse KPI intelligence.",
    seoTitle: "Logistics & Warehouse Optimization Projects",
    seoDescription:
      "Logistics projects: a VRP engine routing 36 deliveries in 0.2 s, a dispatch console, Erlang-C staffing, 44% shorter picking shifts and a warehouse RAG bot.",
  },
  {
    id: "geospatial-intelligence",
    title: "Geospatial Intelligence",
    short: "Geospatial",
    eyebrow: "SPATIAL ML",
    motif: "contour",
    intro:
      "Spatial machine learning on city-scale data: H3 indexing, PostGIS, Getis-Ord hotspot statistics, multi-horizon traffic and demand forecasting and interactive MapLibre dashboards.",
    seoTitle: "Geospatial Machine Learning Projects",
    seoDescription:
      "Geospatial ML project: urban mobility and traffic intelligence on NYC and Chicago data with H3, PostGIS, LightGBM forecasting and crash hotspot detection.",
  },
  {
    id: "web-applications",
    title: "Web Applications & Software",
    short: "Web & Software",
    eyebrow: "PRODUCT ENGINEERING",
    motif: "grid",
    intro:
      "Production-oriented web software: a multi-theme portfolio builder, a client marketing site, and browser consoles that replace legacy desktop tools for enterprise integration and dispatch.",
    seoTitle: "Web Application & Software Projects",
    seoDescription:
      "Web application projects built with Next.js, React and TypeScript: FolioCraft portfolio builder, Lumenstack company website and a Dynamics 365 integration console.",
  },
  {
    id: "qa-security",
    title: "QA & Security Engineering",
    short: "QA & Security",
    eyebrow: "ASSURANCE",
    motif: "shield",
    intro:
      "Evidence-based quality and security engineering: a reusable AI agent skill for QA and OWASP audits, and a software supply-chain graph for SBOM, provenance and vulnerability tracing.",
    seoTitle: "QA Automation & Security Engineering Projects",
    seoDescription:
      "QA and security engineering projects: an AI agent skill for OWASP Top 10 audits and production-readiness verdicts, and an SBOM and vulnerability graph.",
  },
  {
    id: "learning-research",
    title: "Learning & Research",
    short: "Learning & Research",
    eyebrow: "FOUNDATIONS",
    motif: "book",
    intro:
      "Academic and learning records kept for completeness: the final-year AI garbage-sorting research project, a RISC-V processor, internship and fellowship exercises, and a study of a recommender system.",
    seoTitle: "Learning, Academic & Research Projects",
    seoDescription:
      "Academic and learning projects: AI garbage sorting with YOLOv7, a RISC-V processor in Verilog, and internship and fellowship work.",
  },
];

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<CategoryId, Category>;
