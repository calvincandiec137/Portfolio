// ============================================
// EASILY CONFIGURABLE DATA - EDIT THIS FILE
// ============================================

export interface Project {
  id: string
  title: string
  shortName: string
  featured?: boolean
  problem: string
  metric?: string
  tags: string[]
  description: string[]
  githubUrl?: string
  demoUrl?: string
  pypiUrl?: string
  youtubeId?: string
}

export interface Achievement {
  hash: string
  date: string
  title: string
  venue: string
  url?: string
  linkText?: string
  type?: "win" | "paper" | "cert" | "edu"
}

export interface Experience {
  position: string
  company: string
  duration: string
  location: string
  highlights: string[]
}

// ============================================
// PROFILE DATA
// ============================================
export const profile = {
  name: "Faiz Khan",
  title: "AI & Backend Engineer",
  username: "faiz_khan",
  domain: "faiz.engineer",
  resumePath: "https://drive.google.com/file/d/1yNvpCG2FLF-NtvPH8S1c2O7vl8FZriZe/view?usp=drive_link",
  degree: "B.E. in Computer Engineering",
  bio: "B.E. in Computer Engineering student at TSEC building production-grade RAG systems and scalable backend services. Focused on Python, C/C++, low-latency execution, and clean architecture.",
  terminal: {
    os: "Backend & AI Engineering",
    kernel: "AIML Infrastructure",
    uptime: "~2 years active development",
    shell: "Python, C/C++",
    fallbackTask: "last push: scaling RAG pipelines & audit automation",
  },
  contact: {
    email: "khan.faiz.momin@gmail.com",
    github: "https://github.com/calvincandiec137",
    githubUsername: "calvincandiec137",
    linkedin: "https://linkedin.com/in/faiz-khan-yw/",
  },
}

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
// PROJECTS - Top 3 featured & expanded by default
// ============================================
export const projects: Project[] = [
  {
    id: "aegis",
    shortName: "aegis-audit",
    title: "Aegis-Audit – Multi-Agent Financial Audit Platform",
    featured: true,
    problem: "Automates messy financial audit ingestion with human-in-the-loop exception review.",
    metric: "11-step normalization pipeline",
    tags: ["FastAPI", "Groq / LLaMA 3 70B", "PostgreSQL", "Supabase", "Streamlit"],
    description: [
      "Multi-agent financial audit platform built for the Deloitte GenW.AI hackathon, with an 11-step normalization pipeline for messy audit data.",
      "Human-in-the-loop confirmation step keeps auditors in control of AI-flagged exceptions instead of auto-approving them.",
      "Streamlit frontend backed by FastAPI and Supabase/PostgreSQL for persistence.",
    ],
    githubUrl: "https://github.com/calvincandiec137/auditor",
    youtubeId: "79tPTZ6DJvQ",
  },
  {
    id: "aether",
    shortName: "aether",
    title: "AETHER – AI Governance & Adjudication Engine",
    featured: true,
    problem: "Delivers consistent, auditable rulings via multi-agent LLM debate and automated judging.",
    metric: "100% accuracy vs 66.7% single-LLM baseline",
    tags: ["LLM Council", "RoBERTa", "Multi-Agent Debate", "Python"],
    description: [
      "Modular AI governance and adjudication engine using multi-agent debate with automated judging to deliver consistent rulings.",
      "Implemented pluggable evaluator modules so domain teams can drop in specialized reasoning.",
      "Added traceable reasoning graphs and decision logs for transparency, post-hoc analysis, and regulator-ready evidence.",
    ],
    githubUrl: "https://github.com/calvincandiec137/ather",
  },
  {
    id: "nolan",
    shortName: "nolan",
    title: "Nolan – AI-Powered Screenplay Generator & Analyzer",
    featured: true,
    problem: "Privacy-first screenplay IDE running local LLMs with multi-agent narrative critique.",
    metric: "1st Place · TSEC-HACKS 2026",
    tags: ["Local LLMs", "Multi-Agent", "Knowledge Graphs", "FastAPI"],
    description: [
      "AI-driven IDE for writers with context-aware assistance and privacy-first local LLM execution, bridging native and web environments seamlessly.",
      "Multi-agent LLM Council with Director/Editor/Audience roles maintains narrative consistency, identifies plot holes, and maps idea relationships via knowledge graphs.",
      "FastAPI-deployed privacy-focused system won 1st Place at TSEC-HACKS 2026.",
    ],
    youtubeId: "5rkhJy4WTxs",
  },
  {
    id: "groq-rotator",
    shortName: "groq-rotator",
    title: "groq-rotator – Async Groq API Key Rotation Library",
    problem: "Eliminates rate-limit failures in concurrent LLM pipelines via transparent async key rotation.",
    metric: "PyPI v0.1.3",
    tags: ["Python", "AsyncIO", "Proxy Pattern", "PyPI"],
    description: [
      "Published Python library on PyPI for rotating Groq API keys across concurrent requests, extracted from a rate-limiting bottleneck in Aegis-Audit.",
      "Uses an async proxy pattern to transparently rotate keys on hitting rate limits, keeping high-throughput LLM pipelines running without manual key management.",
    ],
    githubUrl: "https://github.com/calvincandiec137/GroqAuto",
    pypiUrl: "https://pypi.org/project/groq-rotator/",
  },
  {
    id: "mind-voice",
    shortName: "mind-voice",
    title: "Mind Voice – Depression Detection System",
    problem: "Combines acoustic signals with linguistic sentiment for robust depression screening.",
    metric: "1st Place · Codeissance 2025",
    tags: ["Agentic AI", "Audio Processing", "ML", "GCP Cloud Run"],
    description: [
      "Multimodal classification pipeline mixing acoustic signals with linguistic sentiment and keyword cues to improve robustness across varied speakers.",
      "Integrated Speech-to-Text with emotion scoring so text and acoustic signals reinforce each other across accents and recording quality.",
      "Deployed on GCP Cloud Run behind API Gateway.",
    ],
    githubUrl: "https://github.com/calvincandiec137/Depression-Detection",
    youtubeId: "VkV4_lyZzUA",
  },
  {
    id: "dochat",
    shortName: "dochat",
    title: "DoChat – AI Document Assistant (RAG System)",
    problem: "Dual-stage retrieval (FAISS + CrossEncoder) for accurate conversational Q&A over PDFs.",
    metric: "1st Place · DOC.AI Hackathon",
    tags: ["FastAPI", "FAISS", "React", "TypeScript", "Groq LLM", "CrossEncoder"],
    description: [
      "Full-stack RAG application enabling conversational Q&A over PDF documents with FastAPI backend, FAISS vector indexing, and Groq LLM integration.",
      "Implemented dual-stage retrieval (vector search + CrossEncoder reranking) with React + TypeScript frontend for real-time document processing.",
    ],
    githubUrl: "https://github.com/calvincandiec137/DoChat",
    youtubeId: "8MGelObxBrU",
  },
  {
    id: "copy-trader",
    shortName: "goodwill-copy-trader",
    title: "Goodwill Copy Trader",
    problem: "Mirrors live trades across multiple broker accounts with Excel-driven config.",
    metric: "100% multi-account order sync",
    tags: ["FastAPI", "Python", "Excel", "GWCIndia API"],
    description: [
      "Automated trade replication system for real-time order mirroring across multiple accounts.",
      "Secure token exchange and Excel-based configuration.",
    ],
    githubUrl: "https://github.com/calvincandiec137/Python-Copy_trader",
    youtubeId: "Qy75lc2OWto",
  },
  {
    id: "n8n-audio",
    shortName: "n8n-audio",
    title: "n8n Audio Processing",
    problem: "Automates pitch and tempo audio transforms triggered from Google Drive uploads.",
    metric: "Zero-touch Drive-to-FFmpeg workflow",
    tags: ["n8n", "Flask", "FFmpeg", "Docker"],
    description: [
      "Workflow for automated audio pitch & tempo modification.",
      "Uses n8n to orchestrate uploads, API calls, and response handling via a custom Flask-FFmpeg service.",
    ],
    githubUrl: "https://github.com/calvincandiec137/n8n_audio_processing",
    youtubeId: "A8C3H94ioqU",
  },
]

// ============================================
// ACHIEVEMENTS (git log --oneline format)
// Deloitte & Hacksplosion intentionally omitted
// since they already appear in Experience.
// ============================================
export const achievements: Achievement[] = [
  {
    hash: "a91f3c2",
    date: "2026",
    title: "1st Place — TSEC-HACKS 2026",
    venue: "24h AI/ML Sprint · Nolan",
    url: "#projects",
    linkText: "nolan",
    type: "win",
  },
  {
    hash: "f40b8e1",
    date: "2026",
    title: "2nd Place — TSDC 2026",
    venue: "24h AI/ML Sprint · AETHER",
    url: "https://github.com/calvincandiec137/ather",
    linkText: "aether",
    type: "win",
  },
  {
    hash: "7d2e19a",
    date: "2026",
    title: "Research Paper — \"Agonistic Meritocracy\"",
    venue: "Published on SSRN",
    url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6605899",
    linkText: "ssrn",
    type: "paper",
  },
  {
    hash: "c38a5b4",
    date: "2025",
    title: "1st Place — Techathon 2025",
    venue: "8h AI/ML Sprint · LLM Council + RoBERTa",
    type: "win",
  },
  {
    hash: "51b9d0e",
    date: "2025",
    title: "1st Place — Codeissance 2025 (TSEC)",
    venue: "Mind Voice multimodal pipeline",
    url: "https://github.com/calvincandiec137/Depression-Detection",
    linkText: "mind-voice",
    type: "win",
  },
  {
    hash: "e82c4f7",
    date: "2024",
    title: "1st Place — DOC.AI Hackathon",
    venue: "48h Hackathon · DoChat RAG",
    url: "https://github.com/calvincandiec137/DoChat",
    linkText: "dochat",
    type: "win",
  },
  {
    hash: "904d6a3",
    date: "2024",
    title: "Certifications",
    venue: "CS50SQL (Harvard) · Python in Data Science (IITM NPTEL) · SQL (HackerRank)",
    type: "cert",
  },
  {
    hash: "1f7b2c8",
    date: "2023-27",
    title: "B.E. in Computer Engineering",
    venue: "Thadomal Shahani Engineering College · CGPA 8.39",
    type: "edu",
  },
]
