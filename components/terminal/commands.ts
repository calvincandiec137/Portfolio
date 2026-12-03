import Fuse from "fuse.js"
import { RESUME_URL, profile, projects } from "@/lib/data"

export interface FolderEntry {
  name: string
  sectionId: string
}

export const FOLDERS: FolderEntry[] = [
  { name: "experience", sectionId: "experience" },
  { name: "skills", sectionId: "skills" },
  { name: "projects", sectionId: "projects" },
  { name: "milestones", sectionId: "milestones" },
  { name: "contact", sectionId: "contact" },
]

export function toProjectSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

export interface ProjectEntry {
  slug: string
  shortTitle: string
  title: string
  tech: string
  description: string[]
  githubUrl?: string
}

export const PROJECT_ENTRIES: ProjectEntry[] = projects.map((p) => ({
  slug: toProjectSlug(p.title),
  shortTitle: p.title,
  title: p.title,
  tech: p.tech,
  description: p.description,
  githubUrl: p.githubUrl,
}))

export const COMMAND_LIST: { name: string; description: string }[] = [
  { name: "help", description: "List all available commands" },
  { name: "whoami", description: "Display profile summary" },
  { name: "neofetch", description: "Display system and stack overview" },
  { name: "ls", description: "List portfolio sections and files (try: ls projects)" },
  { name: "cd", description: "Jump to a section (e.g. cd projects, cd .., cd ~)" },
  { name: "open", description: "Inspect a project by slug (e.g. open cortex)" },
  { name: "resume", description: "Open resume.pdf in a new tab (alias: cat resume.pdf)" },
  { name: "contact", description: "Show email, GitHub, and LinkedIn links" },
  { name: "history", description: "Show command history for this session" },
  { name: "game", description: "Launch retro space shooter (try: game scores, game help)" },
  { name: "clear", description: "Clear terminal output" },
  { name: "sudo", description: "Run a privileged command" },
]

export const NEOFETCH_ASCII = [
  "   __      _    ",
  "  / _|__ _(_)___",
  " |  _/ _` | |_ /",
  " |_| \\__,_|_/__|",
].join("\n")

export const commandFuse = new Fuse(
  COMMAND_LIST.map((c) => c.name),
  { includeScore: true, threshold: 0.45 }
)

export const folderFuse = new Fuse(
  FOLDERS.map((f) => f.name),
  { includeScore: true, threshold: 0.45 }
)

export const projectFuse = new Fuse(PROJECT_ENTRIES, {
  keys: ["slug", "shortTitle"],
  includeScore: true,
  threshold: 0.45,
})

export function findFolder(name: string): FolderEntry | undefined {
  const normalized = name.replace(/\/+$/, "").toLowerCase()
  return FOLDERS.find((f) => f.name === normalized)
}

export function findProject(query: string): ProjectEntry | undefined {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return undefined

  const exact = PROJECT_ENTRIES.find((p) => p.slug === normalized)
  if (exact) return exact

  const prefix = PROJECT_ENTRIES.find((p) => p.slug.startsWith(normalized))
  if (prefix) return prefix

  const fuzzy = projectFuse.search(normalized)
  if (fuzzy.length > 0 && (fuzzy[0].score ?? 1) <= 0.35) {
    return fuzzy[0].item
  }
  return undefined
}

export function getTabCompletions(input: string): {
  completed?: string
  candidates: string[]
} {
  const trimmedStart = input.trimStart()
  const parts = trimmedStart.split(/\s+/)

  if (parts.length <= 1) {
    const query = (parts[0] ?? "").toLowerCase()
    const pool = COMMAND_LIST.map((c) => c.name)
    if (!query) return { candidates: pool }

    const prefixMatches = pool.filter((c) => c.startsWith(query))
    if (prefixMatches.length === 1) {
      return { completed: `${prefixMatches[0]} `, candidates: [] }
    }
    if (prefixMatches.length > 1) {
      return { candidates: prefixMatches }
    }

    const fuzzy = commandFuse.search(query).map((r) => r.item)
    if (fuzzy.length === 1) {
      return { completed: `${fuzzy[0]} `, candidates: [] }
    }
    return { candidates: fuzzy }
  }

  const cmd = parts[0].toLowerCase()
  const arg = parts.slice(1).join(" ").toLowerCase()

  if (cmd === "cd") {
    const pool = FOLDERS.map((f) => f.name)
    const prefixMatches = pool.filter((f) => f.startsWith(arg))
    if (prefixMatches.length === 1) {
      return { completed: `cd ${prefixMatches[0]}`, candidates: [] }
    }
    if (prefixMatches.length > 1) {
      return { candidates: prefixMatches }
    }
    const fuzzy = folderFuse.search(arg).map((r) => r.item)
    if (fuzzy.length === 1) {
      return { completed: `cd ${fuzzy[0]}`, candidates: [] }
    }
    return { candidates: fuzzy }
  }

  if (cmd === "game") {
    const pool = ["scores", "help"]
    const prefixMatches = pool.filter((s) => s.startsWith(arg))
    if (prefixMatches.length === 1) {
      return { completed: `game ${prefixMatches[0]}`, candidates: [] }
    }
    if (prefixMatches.length > 1) {
      return { candidates: prefixMatches }
    }
    return { candidates: [] }
  }

  if (cmd === "open") {
    const pool = PROJECT_ENTRIES.map((p) => p.slug)
    const prefixMatches = pool.filter((s) => s.startsWith(arg))
    if (prefixMatches.length === 1) {
      return { completed: `open ${prefixMatches[0]}`, candidates: [] }
    }
    if (prefixMatches.length > 1) {
      return { candidates: prefixMatches }
    }
    const fuzzy = projectFuse.search(arg).map((r) => r.item.slug)
    if (fuzzy.length === 1) {
      return { completed: `open ${fuzzy[0]}`, candidates: [] }
    }
    return { candidates: fuzzy }
  }

  if (cmd === "ls" && "projects".startsWith(arg)) {
    return { completed: "ls projects", candidates: [] }
  }

  if (cmd === "cat" && "resume.pdf".startsWith(arg)) {
    return { completed: "cat resume.pdf", candidates: [] }
  }

  return { candidates: [] }
}

export function getResumeUrl(): string {
  return RESUME_URL
}

export function getProfileData() {
  return profile
}
