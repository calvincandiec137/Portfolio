// ============================================
// EASILY CONFIGURABLE DATA - EDIT THIS FILE
// ============================================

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
  youtubeId?: string // Add YouTube video ID here (e.g., "dQw4w9WgXcQ")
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

// ============================================
// PROFILE DATA
// ============================================
export const profile = {
  name: "Faiz Khan",
  title: "AI & Backend Developer",
  username: "faiz_khan",
  bio: "Computer Engineering student at TSEC building production-grade RAG systems, and scalable backend services. Skilled in Python and C/C++ with a focus on performance, reliability, and clean architecture.",
  terminal: {
    os: "Backend & AI Engineering",
    kernel: "AIML Infrastructure",
    uptime: "~2 years active development",
    shell: "Python, C/C++",
    currentTask: "Scaling RAG pipelines and low-latency trading systems",
  },

  about: [
    "Computer Engineering student at TSEC focused on AI systems and backend infrastructure. Interned as an SDE at Deloitte (audit-automation tooling) and Nidhi-Harsh Wealth Ventures (low-latency trading infrastructure, event-driven APIs, broker abstraction layers).",
    "Builds production-grade RAG pipelines, multi-agent evaluation systems, and cloud-native AI services. Winner of multiple AI hackathons (DOC.AI, Codeissance, Techathon 2025, TSEC-HACKS 2026) spanning governance AI, multimodal audio intelligence, and backend architecture."
  ],

  contact: {
    email: "khan.faiz.momin@gmail.com",
    github: "https://github.com/calvincandiec137",
    linkedin: "https://linkedin.com/in/faiz-khan-yw/",
  },
}



// ============================================
// STAT BARS
// ============================================
export const statBars: StatBar[] = [
  { label: "Python (FastAPI, Flask, Streamlit)", percentage: 88 },
  { label: "RAG & AI Systems (Embeddings, FAISS, Multi-Agent)", percentage: 84 },
  { label: "Backend Systems (APIs, WebSockets, Event Flows)", percentage: 82 },
  { label: "Databases (PostgreSQL, MySQL, Redis, FAISS)", percentage: 80 },
  { label: "C/C++", percentage: 72 },
]


// ============================================
// SKILLS - Add new categories or skills easily
// ============================================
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

// ============================================
// EXPERIENCE
// ============================================
export const experiences: Experience[] = [
  {
    position: "Software Development Engineer Intern",
    company: "Deloitte, Ext Audit Department",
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

// ============================================
// PROJECTS - Add youtubeId for video embed
// ============================================
export const projects: Project[] = [

  {
    title: "Aegis-Audit – Multi-Agent Financial Audit Platform",
    tech: "FastAPI, Groq/LLaMA 3 70B, PostgreSQL/Supabase, Streamlit",
    description: [
      "Multi-agent financial audit platform built for the Deloitte GenW.AI hackathon, with an 11-step normalization pipeline for messy audit data.",
      "Human-in-the-loop confirmation step keeps auditors in control of AI-flagged exceptions instead of auto-approving them.",
      "Streamlit frontend backed by FastAPI and Supabase/PostgreSQL for persistence.",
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
  },  {
    title:"Nolan – AI-Powered Screenplay Generator & Analyzer",
    tech: "Local LLMs • Multi-Agent AI Systems • Knowledge Graphs • FastAPI",
    description: [
      "AI-driven IDE for writers with context-aware assistance and privacy-first local LLM execution, bridging native and web environments seamlessly.",
      "Multi-agent LLM Council with Director/Editor/Audience roles maintains narrative consistency, identifies plot holes, and maps idea relationships via knowledge graphs.",
      "FastAPI-deployed privacy-focused system won 1st Place at TSEC-HACKS 2026, delivering advanced AI evaluation for serious authors.",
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
      "Full-stack RAG application enabling conversational Q&A over PDF documents with FastAPI backend, FAISS vector indexing, and Groq LLM integration.",
      "Implemented dual-stage retrieval (vector search + CrossEncoder reranking) with React + TypeScript frontend for real-time document processing.",
      "Architected modular components with configurable parameters for seamless upload-to-query workflows and production-grade scalability.",
    ],
    githubUrl: "https://github.com/calvincandiec137/DoChat",
    youtubeId: "8MGelObxBrU",
  },
  {
    title: "groq-rotator – Async Groq API Key Rotation Library",
    tech: "Python, Async, Proxy Pattern, PyPI",
    description: [
      "Published Python library on PyPI for rotating Groq API keys across concurrent requests, extracted from a rate-limiting bottleneck in Aegis-Audit.",
      "Uses an async proxy pattern to transparently rotate keys on hitting rate limits, keeping high-throughput LLM pipelines running without manual key management.",
      "Live on PyPI as groq-rotator (v0.1.3).",
    ],
    githubUrl: "https://github.com/calvincandiec137/GroqAuto",
  },
  {
    title: "Goodwill Copy Trader",
    tech: "FastAPI, Python, Excel, GWCIndia API",
    description: [
      "Automated trade replication system for real-time order mirroring.",
      "100% order synchronization across multiple accounts.",
      "Secure token exchange & Excel-based configuration.",
    ],
    githubUrl: "https://github.com/calvincandiec137/Python-Copy_trader",
    youtubeId: "Qy75lc2OWto",
  },
  {
    title: "n8n Audio Processing",
    tech: "n8n, Flask API, FFmpeg, Docker",
    description: [
     "Workflow for automated audio pitch & tempo modification.",
     "Uses n8n to orchestrate uploads, API calls, and response handling.",
     "Audio processed via custom Flask-FFmpeg.",
     "Triggers using new file upload in Drive."
    ],
    githubUrl: "https://github.com/calvincandiec137/n8n_audio_processing",
    youtubeId: "A8C3H94ioqU"
  },

]

// ============================================
// ACHIEVEMENTS
// ============================================
export const achievements: Achievement[] = [
  {
    date: "2026",
    title: "Deloitte SDE Intern, Ext Audit Department",
    description: "Built audit-automation tooling including Exception Analysis (rule-based checks across 36,000+ records) and a GenW/Agent Builder migration for production use.",
  },
  {
    date: "2026",
    title: "Hacksplosion National Level Hackathon",
    description: "Placed in the national-level hackathon, securing the Deloitte SDE Internship offer.",
  },
  {
    date: "2026",
    title: "1st Place - TSEC-HACKS 2026",
    description: "24-hour AI/ML Sprint - Nolan, an AI-powered screenplay generator and analyzer.",
  },
  {
    date: "2026",
    title: "2nd Place - TSDC 2026",
    description: "24-hour AI/ML Sprint - Built AETHER, an AI governance and adjudication engine.",
  },
  {
    date: "2026",
    title: "Published Research Paper - \"Agonistic Meritocracy\"",
    description: "Published on SSRN.",
    url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6605899",
    linkText: "SSRN_Paper",
  },
  {
    date: "2025",
    title: "1st Place - Techathon 2025",
    description: "8-hour AI/ML Sprint - Built LLM Council for AI-vs-human text classification using adversarial LLM arguments and fine-tuned RoBERTa judge.",
  },
  { date: "2025",
    title: "1st Place - Codeissance 2025 (TSEC)",
    description:
      "Mind Voice - multimodal ML pipeline combining acoustic and linguistic signals for depression detection.",
  },
  {
    date: "2024",
    title: "1st Place - DOC.AI Hackathon",
    description: "48-hour hackathon - Built DoChat, an advanced RAG system with FAISS indexing, contextual Q&A, citation tracking, and multi-document analytics.",
  },
  {
    date: "2024",
    title: "Certifications",
    description:
      "CS50SQL (Harvard University) • Python in Data Science (IIT Madras NPTEL) • SQL Certified (HackerRank)",
  },
  {
    date: "2023 - 2027",
    title: "B.E in Computer Science",
    description: "Thadomal Shahani Engineering College (CGPA: 8.39)",
  },
]