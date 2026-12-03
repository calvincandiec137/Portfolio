export interface Skill {
  name: string
}

export interface SkillCategory {
  title: string
  skills: Skill[]
}

export interface Project {
  title: string
  tech: string
  description: string[]
  githubUrl?: string
  youtubeId?: string
}

export interface Achievement {
  date: string
  title: string
  description: string
  url?: string
  linkText?: string
}

export interface Experience {
  position: string
  company: string
  duration: string
  location: string
  highlights: string[]
}

export interface StatBar {
  label: string
  percentage: number
}

export const RESUME_URL =
  "https://drive.google.com/file/d/1e6Y4j_8zpVgqJUvPwVD5ZZHx4sTooPVa/view?usp=sharing"

export const profile = {
  name: "Faiz Khan",
  title: "AI & Backend Engineer",
  username: "faiz_khan",
  bio: "Computer Science student at TSEC building production-grade RAG systems and scalable backend services. Skilled in Python and C/C++ with a focus on performance, reliability, and clean architecture.",
  terminal: {
    os: "Backend & AI Engineering",
    kernel: "AIML Infrastructure",
    uptime: "~2 years active development",
    shell: "Python, C/C++",
    currentTask: "Scaling RAG pipelines and low-latency trading systems",
  },

  about: [
    "Computer Science student at TSEC focused on AI systems and backend infrastructure. Interned as an SDE at Deloitte (audit-automation tooling) and Nidhi-Harsh Wealth Ventures (low-latency trading infrastructure, event-driven APIs, broker abstraction layers).",
    "Builds production-grade RAG pipelines, multi-agent evaluation systems, and cloud-native AI services. Winner of multiple AI hackathons (DOC.AI, Codeissance, Techathon 2025, TSEC-HACKS 2026) spanning governance AI, multimodal audio intelligence, and backend architecture.",
  ],

  contact: {
    email: "khan.faiz.momin@gmail.com",
    github: "https://github.com/calvincandiec137",
    linkedin: "https://linkedin.com/in/faiz-khan-yw/",
  },
}

export const statBars: StatBar[] = [
  { label: "Python (FastAPI, Flask, Streamlit)", percentage: 88 },
  { label: "RAG & AI Systems (Embeddings, FAISS, Multi-Agent)", percentage: 84 },
  { label: "Backend Systems (APIs, WebSockets, Event Flows)", percentage: 82 },
  { label: "Databases (PostgreSQL, MySQL, Redis, FAISS)", percentage: 80 },
  { label: "C/C++", percentage: 72 },
]

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: [{ name: "Python" }, { name: "C" }, { name: "C++" }, { name: "SQL" }],
  },
  {
    title: "Databases",
    skills: [
      { name: "MySQL" },
      { name: "PostgreSQL" },
      { name: "SQLite" },
      { name: "Redis" },
      { name: "FAISS (Vector DB)" },
    ],
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      { name: "FastAPI" },
      { name: "Flask" },
      { name: "React" },
      { name: "Streamlit" },
      { name: "WebSockets" },
    ],
  },
  {
    title: "AI/ML & NLP",
    skills: [
      { name: "Embeddings" },
      { name: "RAG" },
      { name: "FAISS indexing" },
      { name: "Multi-agent" },
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      { name: "AWS (S3, Lambda, Bedrock)" },
      { name: "GCP Cloud Run" },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "n8n" },
      { name: "Linux" },
      { name: "Git" },
      { name: "VS Code" },
      { name: "Postman" },
    ],
  },
]

export const experiences: Experience[] = [
  {
    position: "Software Development Engineer Intern",
    company: "Deloitte, External Audit Department",
    duration: "Jun 2026 - Aug 2026",
    location: "Mumbai, India",
    highlights: [
      "Built Exception Analysis, a Python tool running rule-based checks across 36,000+ records in 6 seconds to surface CA-defined audit red flags.",
      "Migrated Exception Analysis to GenW using Agent Builder for production use within the audit team's workflow.",
      "Built a Projection Tracker replacing repetitive Excel-based data entry with persistent data management and visual insights.",
      "Secured the internship by placing in the Hacksplosion National Level Hackathon.",
    ],
  },
  {
    position: "Software Development Engineer Intern",
    company: "Nidhi-Harsh Wealth Ventures",
    duration: "Jan 2026 - Feb 2026",
    location: "Remote",
    highlights: [
      "Contributed to AlgoBridge, adding WebSocket-driven price triggers and event-based order flows to keep NIFTY/BANKNIFTY executions reliable under sub-second constraints.",
      "Built an abstraction layer for FYERS orders and webhooks so strategies deploy once across brokers.",
      "Delivered a Flask REST API and Streamlit dashboard so non-technical operators can configure strategies.",
      "Implemented an option instrument resolver caching 6,000+ symbols to translate human-readable inputs into broker-specific instruments, reducing lookup latency and order errors.",
    ],
  },
]

export const projects: Project[] = [
  {
    title: "Cortex – Industrial Knowledge Intelligence Platform",
    tech: "FastAPI, Neo4j, Qdrant, PostgreSQL, Next.js, Ollama",
    description: [
      "Built a multi-format ingestion pipeline (PDF, Excel/CSV, DOCX, email, OCR) that chunks, embeds locally, and merges deduplicated entities into a Neo4j knowledge graph.",
      "Implemented a hybrid retrieval copilot combining Qdrant semantic search and Neo4j graph traversal for streamed, cited, multi-document Q&A.",
      "Added automated Maintenance RCA, regulatory Compliance Intelligence (OISD, PESO, Factory Act 1948), and a Lessons Learned engine for ET Hackathon 2026.",
    ],
    githubUrl: "https://github.com/Niteshd05/ET_Hackathon_Team_maybe_coders",
    youtubeId: "D_ektyxiDPM",
  },
  {
    title: "Aegis-Audit – Multi-Agent Financial Audit Platform",
    tech: "FastAPI, Groq/LLaMA 3 70B, PostgreSQL/Supabase, Streamlit",
    description: [
      "Built a multi-agent financial audit platform for the Deloitte GenW.AI hackathon with an 11-step normalization pipeline for messy audit data.",
      "Added a human-in-the-loop confirmation step so auditors stay in control of AI-flagged exceptions instead of auto-approving them.",
      "Built a Streamlit frontend backed by FastAPI and Supabase/PostgreSQL for persistence.",
    ],
    githubUrl: "https://github.com/calvincandiec137/auditor",
    youtubeId: "79tPTZ6DJvQ",
  },
  {
    title: "AETHER – AI Governance & Adjudication Engine",
    tech: "LLM Council, RoBERTa, Multi-Agent Debate",
    description: [
      "Designed AETHER as a modular AI governance and adjudication engine using multi-agent debate with automated judging to deliver consistent rulings.",
      "Implemented pluggable evaluator modules so domain teams can drop in specialized reasoning.",
      "Added traceable reasoning graphs and decision logs to support transparency, post-hoc analysis, and regulator-ready evidence.",
    ],
    githubUrl: "https://github.com/calvincandiec137/ather",
  },
  {
    title: "Nolan – AI-Powered Screenplay Generator & Analyzer",
    tech: "Local LLMs, Multi-Agent AI Systems, Knowledge Graphs, FastAPI",
    description: [
      "Built an AI-driven IDE for writers with context-aware assistance and privacy-first local LLM execution across native and web clients.",
      "Implemented a multi-agent LLM Council with Director, Editor, and Audience roles to maintain narrative consistency, flag plot holes, and map ideas via knowledge graphs.",
      "Deployed the backend on FastAPI and won 1st Place at TSEC-HACKS 2026.",
    ],
    githubUrl: "",
    youtubeId: "5rkhJy4WTxs",
  },
  {
    title: "Mind Voice – Depression Detection System",
    tech: "Agentic AI, ML, Audio Processing, GCP",
    description: [
      "Designed a multimodal classification pipeline mixing acoustic signals with linguistic sentiment and keyword cues to improve robustness across varied speakers.",
      "Integrated Speech-to-Text with emotion scoring so text and acoustic signals reinforce each other, improving prediction reliability across accents and recording quality.",
      "Deployed on GCP Cloud Run behind API Gateway, enabling fast iteration without redeploying clients.",
    ],
    githubUrl: "https://github.com/calvincandiec137/Depression-Detection",
    youtubeId: "VkV4_lyZzUA",
  },
  {
    title: "DoChat – AI Document Assistant (RAG System)",
    tech: "FastAPI, FAISS, React, TypeScript, Groq LLM, CrossEncoder",
    description: [
      "Built a full-stack RAG application for conversational Q&A over PDFs using FastAPI, FAISS vector indexing, and Groq LLMs.",
      "Implemented dual-stage retrieval (vector search and CrossEncoder reranking) with a React and TypeScript frontend for real-time document processing.",
      "Structured modular ingestion and query components with configurable chunking and retrieval parameters.",
    ],
    githubUrl: "https://github.com/calvincandiec137/DoChat",
    youtubeId: "8MGelObxBrU",
  },
  {
    title: "groq-rotator – Async Groq API Key Rotation Library",
    tech: "Python, Async, Proxy Pattern, PyPI",
    description: [
      "Published a Python library on PyPI for rotating Groq API keys across concurrent requests, extracted from a rate-limiting bottleneck in Aegis-Audit.",
      "Used an async proxy pattern to transparently rotate keys on rate limits, keeping high-throughput LLM pipelines running without manual key management.",
      "Released on PyPI as groq-rotator (v0.1.3).",
    ],
    githubUrl: "https://github.com/calvincandiec137/GroqAuto",
  },
  {
    title: "Goodwill Copy Trader",
    tech: "FastAPI, Python, Excel, GWCIndia API",
    description: [
      "Built an automated trade replication system for real-time order mirroring across accounts.",
      "Achieved 100% order synchronization across linked trading accounts.",
      "Added secure token exchange and Excel-based strategy configuration.",
    ],
    githubUrl: "https://github.com/calvincandiec137/Python-Copy_trader",
    youtubeId: "Qy75lc2OWto",
  },
  {
    title: "n8n Audio Processing",
    tech: "n8n, Flask API, FFmpeg, Docker",
    description: [
      "Built an automated workflow for audio pitch and tempo modification.",
      "Used n8n to orchestrate uploads, API calls, and response handling.",
      "Processed audio files through a custom Flask and FFmpeg service.",
      "Triggered by new file uploads to Google Drive.",
    ],
    githubUrl: "https://github.com/calvincandiec137/n8n_audio_processing",
    youtubeId: "A8C3H94ioqU",
  },
]

export const achievements: Achievement[] = [
  {
    date: "2026",
    title: "Deloitte SDE Intern, External Audit Department",
    description:
      "Built audit-automation tooling including Exception Analysis (rule-based checks across 36,000+ records) and a GenW/Agent Builder migration for production use.",
  },
  {
    date: "2026",
    title: "Hacksplosion National Level Hackathon",
    description:
      "Placed in the national-level hackathon, securing the Deloitte SDE Internship offer.",
  },
  {
    date: "2026",
    title: "1st Place - TSEC-HACKS 2026",
    description:
      "24-hour AI/ML Sprint - Nolan, an AI-powered screenplay generator and analyzer.",
  },
  {
    date: "2026",
    title: "2nd Place - TSDC 2026",
    description:
      "24-hour AI/ML Sprint - Built AETHER, an AI governance and adjudication engine.",
  },
  {
    date: "2026",
    title: 'Published Research Paper - "Agonistic Meritocracy"',
    description: "Published on SSRN.",
    url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6605899",
    linkText: "SSRN_Paper",
  },
  {
    date: "2025",
    title: "1st Place - Techathon 2025",
    description:
      "8-hour AI/ML Sprint - Built LLM Council for AI-vs-human text classification using adversarial LLM arguments and fine-tuned RoBERTa judge.",
  },
  {
    date: "2025",
    title: "1st Place - Codeissance 2025 (TSEC)",
    description:
      "Mind Voice - multimodal ML pipeline combining acoustic and linguistic signals for depression detection.",
  },
  {
    date: "2024",
    title: "1st Place - DOC.AI Hackathon",
    description:
      "48-hour hackathon - Built DoChat, an advanced RAG system with FAISS indexing, contextual Q&A, citation tracking, and multi-document analytics.",
  },
  {
    date: "2024",
    title: "Certifications",
    description:
      "CS50SQL (Harvard University) • Python in Data Science (IIT Madras NPTEL) • SQL Certified (HackerRank)",
  },
  {
    date: "2023 - 2027",
    title: "B.E. in Computer Science",
    description: "Thadomal Shahani Engineering College (CGPA: 8.39)",
  },
]
