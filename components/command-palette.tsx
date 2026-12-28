"use client"

import * as React from "react"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import { profile, projects } from "@/lib/data"
import {
  ArrowUpRight,
  Copy,
  FileDown,
  FolderGit2,
  Mail,
  Terminal,
  Briefcase,
  Trophy,
  Home,
} from "lucide-react"

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function openProjectById(id: string) {
  window.dispatchEvent(new CustomEvent("portfolio:open-project", { detail: { id } }))
  requestAnimationFrame(() => {
    const card = document.getElementById(`project-${id}`)
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "start" })
      return
    }
    const section = document.getElementById("projects")
    if (section) section.scrollIntoView({ behavior: "smooth" })
  })
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        onOpenChange(!open)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [open, onOpenChange])

  const navigate = (hash: string) => {
    onOpenChange(false)
    const id = hash.replace("#", "")
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      window.location.href = `mailto:${profile.contact.email}`
    }
    onOpenChange(false)
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Command Palette"
      description="Jump to sections, projects, or actions"
      className="bg-card border-border font-mono w-[92vw] sm:max-w-2xl"
    >
      <CommandInput placeholder="Type a command or search..." className="font-mono" />
      <CommandList className="font-mono max-h-[420px] [&_[cmdk-item]]:py-2">
        <CommandEmpty>No results found.</CommandEmpty>

        <CommandGroup heading="navigation">
          <CommandItem onSelect={() => navigate("#home")}>
            <Home className="text-term" />
            <span>home/</span>
          </CommandItem>
          <CommandItem onSelect={() => navigate("#experience")}>
            <Briefcase className="text-term" />
            <span>experience/</span>
          </CommandItem>
          <CommandItem onSelect={() => navigate("#projects")}>
            <FolderGit2 className="text-term" />
            <span>projects/</span>
          </CommandItem>
          <CommandItem onSelect={() => navigate("#achievements")}>
            <Trophy className="text-term" />
            <span>achievements/</span>
          </CommandItem>
          <CommandItem onSelect={() => navigate("#contact")}>
            <Mail className="text-term" />
            <span>contact/</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="projects">
          {projects.map((p) => (
            <CommandItem
              key={p.id}
              value={`${p.shortName} ${p.title} ${p.tags.join(" ")}`}
              onSelect={() => {
                onOpenChange(false)
                openProjectById(p.id)
              }}
            >
              <Terminal className="text-muted-foreground" />
              <span className="truncate">{p.shortName}</span>
              <span className="ml-auto text-xs text-muted-foreground truncate max-w-[180px]">
                {p.tags[0]}
              </span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="actions">
          <CommandItem
            onSelect={() => {
              onOpenChange(false)
              window.open(profile.resumePath, "_blank", "noopener,noreferrer")
            }}
          >
            <FileDown className="text-term" />
            <span>Download resume.pdf</span>
          </CommandItem>
          <CommandItem onSelect={copyEmail}>
            <Copy className="text-muted-foreground" />
            <span>{copied ? "Copied email!" : `Copy ${profile.contact.email}`}</span>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              onOpenChange(false)
              window.open(profile.contact.github, "_blank", "noopener,noreferrer")
            }}
          >
            <ArrowUpRight className="text-muted-foreground" />
            <span>Open GitHub</span>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              onOpenChange(false)
              window.open(profile.contact.linkedin, "_blank", "noopener,noreferrer")
            }}
          >
            <ArrowUpRight className="text-muted-foreground" />
            <span>Open LinkedIn</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
