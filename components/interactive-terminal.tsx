"use client"

import { useRef, useState } from "react"
import { profile, projects } from "@/lib/data"
import { openProjectById } from "@/components/command-palette"

interface TerminalEntry {
  cmd: string
  output: string[]
}

interface InteractiveTerminalProps {
  latestCommit: string
}

function buildNeofetch(latestCommit: string): string[] {
  const { terminal } = profile
  return [
    `OS:           ${terminal.os}`,
    `Kernel:       ${terminal.kernel}`,
    `Uptime:       ${terminal.uptime}`,
    `Shell:        ${terminal.shell}`,
    `Current Task: ${latestCommit}`,
  ]
}

export function InteractiveTerminal({
  latestCommit,
}: InteractiveTerminalProps) {
  const [input, setInput] = useState("")
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      cmd: "neofetch",
      output: buildNeofetch(latestCommit),
    },
  ])
  const inputRef = useRef<HTMLInputElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  const runCommand = (raw: string) => {
    const trimmed = raw.trim()
    if (!trimmed) return

    const [cmd, ...args] = trimmed.toLowerCase().split(/\s+/)
    let output: string[] = []

    if (cmd === "clear") {
      setHistory([])
      return
    } else if (cmd === "help") {
      output = [
        "available commands:",
        "  help          list commands",
        "  whoami        short bio",
        "  neofetch      system summary + latest commit",
        "  projects      jump to projects/",
        "  open <name>   open a project (e.g. open aegis, open aether, open nolan)",
        "  experience    jump to experience/",
        "  achievements  jump to achievements/",
        "  resume        open resume.pdf",
        "  contact       jump to contact/",
        "  clear         clear terminal output",
      ]
    } else if (cmd === "whoami") {
      output = [`${profile.name} — ${profile.title}`, profile.degree, profile.domain]
    } else if (cmd === "neofetch") {
      output = buildNeofetch(latestCommit)
    } else if (cmd === "ls") {
      output = ["experience/  projects/  achievements/  contact/  resume.pdf"]
    } else if (cmd === "projects") {
      scrollTo("projects")
      output = [
        "scrolling to projects/ ...",
        ...projects.map((p) => `  - ${p.shortName}${p.featured ? " *" : ""}`),
      ]
    } else if (cmd === "experience") {
      scrollTo("experience")
      output = ["scrolling to experience/ ..."]
    } else if (cmd === "achievements") {
      scrollTo("achievements")
      output = ["scrolling to achievements/ ..."]
    } else if (cmd === "contact") {
      scrollTo("contact")
      output = [
        `email:    ${profile.contact.email}`,
        `github:   ${profile.contact.github}`,
        `linkedin: ${profile.contact.linkedin}`,
      ]
    } else if (cmd === "resume") {
      window.open(profile.resumePath, "_blank", "noopener,noreferrer")
      output = ["opening resume.pdf ..."]
    } else if (cmd === "open") {
      const target = args.join(" ").trim()
      if (!target) {
        output = ["usage: open <project>  (try: open aegis, open aether, open nolan)"]
      } else {
        const match = projects.find(
          (p) =>
            p.id.toLowerCase().includes(target) ||
            p.shortName.toLowerCase().includes(target) ||
            p.title.toLowerCase().includes(target) ||
            (target === "ather" && p.id === "aether")
        )
        if (match) {
          openProjectById(match.id)
          output = [`opening ${match.shortName} ...`]
        } else {
          output = [
            `project not found: "${target}". try: ${projects
              .slice(0, 4)
              .map((p) => p.shortName)
              .join(", ")}`,
          ]
        }
      }
    } else {
      output = [`command not found: ${cmd}. type "help" for available commands.`]
    }

    setHistory((prev) => [...prev, { cmd: trimmed, output }])
    requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight
      }
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    runCommand(input)
    setInput("")
  }

  return (
    <div
      className="bg-card border border-border rounded text-sm text-card-foreground max-w-2xl cursor-text"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex items-center justify-between px-4 py-2 border-b border-border text-xs text-foreground/70">
        <span>{profile.username}@{profile.domain}:~</span>
        <span className="hidden sm:inline">type &quot;help&quot;</span>
      </div>

      <div
        ref={scrollRef}
        className="p-4 pb-5 max-h-80 overflow-y-auto space-y-3"
      >
        {history.map((entry, idx) => (
          <div key={idx}>
            <div className="flex items-center">
              <span className="text-term mr-2 select-none">$</span>
              <span className="text-foreground">{entry.cmd}</span>
            </div>
            {entry.output.length > 0 && (
              <pre className="text-muted-foreground mt-1.5 whitespace-pre-wrap text-xs sm:text-sm leading-relaxed">
                {entry.output.join("\n")}
              </pre>
            )}
          </div>
        ))}

        <form onSubmit={handleSubmit} className="flex items-center">
          <span className="text-term mr-2 select-none">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="help"
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            aria-label="Interactive terminal input"
            className="w-full bg-transparent text-foreground placeholder:text-muted-foreground/75 focus:outline-none text-sm"
          />
        </form>
      </div>
    </div>
  )
}
