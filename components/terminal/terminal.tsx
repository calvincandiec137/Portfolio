"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import type React from "react"
import dynamic from "next/dynamic"
import { TypeAnimation } from "react-type-animation"
import { useMediaQuery, useSessionStorage } from "usehooks-ts"
import { readStoredScores } from "./game/game-config"
import {
  BOOT_COMMANDS,
  BOOT_HINT,
  BOOT_STORAGE_KEY,
  type BootStep,
} from "./boot-sequence"
import {
  COMMAND_LIST,
  FOLDERS,
  NEOFETCH_ASCII,
  PROJECT_ENTRIES,
  commandFuse,
  findFolder,
  findProject,
  getProfileData,
  getResumeUrl,
  getTabCompletions,
} from "./commands"
import { CrtWarpFilter } from "./crt-warp-filter"

interface TerminalEntry {
  id: number
  prompt: string
  command: string
  output: React.ReactNode
}

interface TerminalPanelProps {
  title: string
  footer: string
  children: React.ReactNode
}

function TerminalPanel({ title, footer, children }: TerminalPanelProps) {
  return (
    <div className="crt-panel rounded-xs overflow-hidden text-sm md:text-base">
      <div className="flex items-center justify-between px-3 py-1 border-b border-primary/50 bg-primary/10 text-primary font-bold text-xs md:text-sm">
        <span>{title}</span>
        <span aria-hidden="true">X</span>
      </div>
      <div className="p-3">{children}</div>
      <div className="px-3 py-1 border-t border-primary/30 text-[11px] md:text-xs text-crt-green-dim">
        {footer}
      </div>
    </div>
  )
}

const SpaceShooter = dynamic(
  () => import("./game/space-shooter").then((m) => m.SpaceShooter),
  {
    ssr: false,
    loading: () => (
      <div className="crt-panel rounded-xs p-4 text-xs md:text-sm text-crt-green-dim">
        LOADING SPACE-SHOOTER.EXE ...
      </div>
    ),
  }
)

const MOBILE_CHIPS = [
  { label: "HELP", command: "help" },
  { label: "WHOAMI", command: "whoami" },
  { label: "LS", command: "ls" },
  { label: "PROJECTS", command: "ls projects" },
  { label: "RESUME", command: "resume" },
  { label: "CONTACT", command: "contact" },
]

export function Terminal() {
  const profile = getProfileData()
  const resumeUrl = getResumeUrl()

  const prefersReducedMotion = useMediaQuery(
    "(prefers-reduced-motion: reduce)",
    { initializeWithValue: false }
  )
  const isMobile = useMediaQuery("(max-width: 767px)", {
    initializeWithValue: false,
  })
  const [hasBooted, setHasBooted] = useSessionStorage<boolean>(
    BOOT_STORAGE_KEY,
    false,
    { initializeWithValue: false }
  )

  const [bootIndex, setBootIndex] = useState<number>(0)
  const [bootComplete, setBootComplete] = useState<boolean>(false)
  const [cwd, setCwd] = useState<string>("~")
  const [entries, setEntries] = useState<TerminalEntry[]>([])
  const [inputValue, setInputValue] = useState<string>("")
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState<number>(-1)
  const [isGameOpen, setIsGameOpen] = useState<boolean>(false)
  const [gameAnnouncement, setGameAnnouncement] = useState<string>("")

  const nextIdRef = useRef(1)
  const outputRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const bootStartedRef = useRef(false)

  const formatPrompt = useCallback((dir: string) => {
    return `FAIZ@PORTFOLIO:${dir}$`
  }, [])

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
    }
  }, [])

  const renderCommandOutput = useCallback(
    (
      rawCommand: string,
      _currentDir: string,
      cmdHistory: string[],
      onRunCommand: (cmd: string) => void
    ): {
      output: React.ReactNode
      nextDir?: string
      shouldClear?: boolean
      openGame?: boolean
    } => {
      const trimmed = rawCommand.trim()
      if (!trimmed) {
        return { output: null }
      }

      const [rawCmd, ...rest] = trimmed.split(/\s+/)
      const cmd = rawCmd.toLowerCase()
      const arg = rest.join(" ")
      const argLower = arg.toLowerCase()

      if (cmd === "clear") {
        return { output: null, shouldClear: true }
      }

      if (cmd === "help") {
        return {
          output: (
            <TerminalPanel
              title="HELP // COMMANDS"
              footer="TAB COMPLETE / UP-DOWN HISTORY / CTRL+L CLEAR"
            >
              <div className="space-y-1">
                {COMMAND_LIST.map((item) => (
                  <div key={item.name} className="flex flex-wrap gap-x-4">
                    <span className="text-primary font-bold min-w-24">
                      {item.name}
                    </span>
                    <span className="text-crt-green-dim">{item.description}</span>
                  </div>
                ))}
              </div>
            </TerminalPanel>
          ),
        }
      }

      if (cmd === "whoami") {
        return {
          output: (
            <div className="space-y-1">
              <div className="text-primary font-bold">
                {profile.name} — {profile.title}
              </div>
              <div className="text-crt-green-dim">{profile.bio}</div>
            </div>
          ),
        }
      }

      if (cmd === "neofetch") {
        const { terminal } = profile
        return {
          output: (
            <TerminalPanel
              title="NEOFETCH"
              footer="SYSTEM PROFILE / ACTIVE SESSION"
            >
              <div className="flex flex-col md:flex-row gap-4 md:gap-6 py-1">
                <pre className="text-primary leading-tight font-mono select-none text-xs md:text-sm">
                  {NEOFETCH_ASCII}
                </pre>
                <div className="space-y-0.5">
                  <div>
                    <span className="text-primary font-bold">OS:</span>{" "}
                    <span className="text-crt-green-dim">{terminal.os}</span>
                  </div>
                  <div>
                    <span className="text-primary font-bold">KERNEL:</span>{" "}
                    <span className="text-crt-green-dim">{terminal.kernel}</span>
                  </div>
                  <div>
                    <span className="text-primary font-bold">UPTIME:</span>{" "}
                    <span className="text-crt-green-dim">{terminal.uptime}</span>
                  </div>
                  <div>
                    <span className="text-primary font-bold">SHELL:</span>{" "}
                    <span className="text-crt-green-dim">{terminal.shell}</span>
                  </div>
                  <div>
                    <span className="text-primary font-bold">TASK:</span>{" "}
                    <span className="text-crt-green-dim">
                      {terminal.currentTask}
                    </span>
                  </div>
                </div>
              </div>
            </TerminalPanel>
          ),
        }
      }

      if (cmd === "ls" && argLower === "projects") {
        return {
          output: (
            <TerminalPanel
              title="PROJECTS // INDEX"
              footer="ENTER OPEN / CLICK ROW TO INSPECT"
            >
              <div className="space-y-1">
                {PROJECT_ENTRIES.map((p, idx) => (
                  <button
                    key={p.slug}
                    type="button"
                    onClick={() => onRunCommand(`open ${p.slug}`)}
                    className="w-full text-left flex flex-wrap items-baseline gap-x-3 px-2 py-0.5 text-primary hover:bg-primary hover:text-background focus-visible:bg-primary focus-visible:text-background transition-colors cursor-pointer"
                  >
                    <span className="font-bold">
                      &gt;{idx + 1} {p.slug}
                    </span>
                    <span className="opacity-75 text-xs md:text-sm">
                      // {p.shortTitle}
                    </span>
                  </button>
                ))}
              </div>
            </TerminalPanel>
          ),
        }
      }

      if (cmd === "ls") {
        return {
          output: (
            <TerminalPanel
              title="DIRECTORY // ~"
              footer="ENTER OPEN / CLICK FOLDER TO JUMP"
            >
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-1.5 sm:gap-x-4 sm:gap-y-1.5">
                {FOLDERS.map((folder, idx) => (
                  <button
                    key={folder.name}
                    type="button"
                    onClick={() => onRunCommand(`cd ${folder.name}`)}
                    className="text-left px-2 py-0.5 font-bold text-primary hover:bg-primary hover:text-background focus-visible:bg-primary focus-visible:text-background transition-colors cursor-pointer"
                  >
                    &gt;{idx + 1} {folder.name}/
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => onRunCommand("cat resume.pdf")}
                  className="text-left px-2 py-0.5 font-bold text-crt-green-dim hover:bg-primary hover:text-background focus-visible:bg-primary focus-visible:text-background transition-colors cursor-pointer"
                >
                  &gt;6 resume.pdf
                </button>
                <button
                  type="button"
                  onClick={() => onRunCommand("game")}
                  className="text-left px-2 py-0.5 font-bold text-crt-green-dim hover:bg-primary hover:text-background focus-visible:bg-primary focus-visible:text-background transition-colors cursor-pointer"
                >
                  &gt;7 space-shooter.exe
                </button>
              </div>
            </TerminalPanel>
          ),
        }
      }

      if (cmd === "cd") {
        if (!arg || argLower === "~") {
          return {
            output: <span className="text-crt-green-dim">~</span>,
            nextDir: "~",
          }
        }
        if (argLower === "..") {
          return {
            output: (
              <span className="text-crt-green-dim">→ RETURNED TO ~</span>
            ),
            nextDir: "~",
          }
        }

        const folder = findFolder(argLower)
        if (folder) {
          scrollToSection(folder.sectionId)
          return {
            output: (
              <span className="text-primary">→ JUMPING TO {folder.name}/</span>
            ),
            nextDir: `~/${folder.name}`,
          }
        }

        return {
          output: (
            <span className="text-crt-amber">
              CD: NO SUCH DIRECTORY: {arg}
            </span>
          ),
        }
      }

      if (cmd === "open") {
        if (!arg) {
          return {
            output: (
              <span className="text-crt-amber">
                USAGE: OPEN &lt;PROJECT-SLUG&gt;. RUN &apos;LS PROJECTS&apos; TO SEE SLUGS.
              </span>
            ),
          }
        }
        const project = findProject(arg)
        if (project) {
          return {
            output: (
              <TerminalPanel
                title={`PROJECT // ${project.slug}`}
                footer="ENTER OPEN / CLICK REPO LINK"
              >
                <div className="space-y-2">
                  <div className="text-primary font-bold">{project.title}</div>
                  <div className="text-crt-green-dim text-xs md:text-sm">
                    {project.tech}
                  </div>
                  <ul className="list-disc pl-4 space-y-1 text-foreground">
                    {project.description.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                  {project.githubUrl && (
                    <div>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-2 py-0.5 text-primary font-bold hover:bg-primary hover:text-background focus-visible:bg-primary focus-visible:text-background transition-colors"
                      >
                        &gt; GITHUB_REPO ↗
                      </a>
                    </div>
                  )}
                </div>
              </TerminalPanel>
            ),
          }
        }
        return {
          output: (
            <span className="text-crt-amber">
              PROJECT NOT FOUND: {arg}. TRY &apos;LS PROJECTS&apos; TO LIST SLUGS.
            </span>
          ),
        }
      }

      if (cmd === "resume" || (cmd === "cat" && argLower === "resume.pdf")) {
        window.open(resumeUrl, "_blank", "noopener,noreferrer")
        return {
          output: (
            <span className="text-primary">
              OPENING RESUME.PDF IN NEW TAB... (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:bg-primary hover:text-background px-1"
              >
                LINK
              </a>
              )
            </span>
          ),
        }
      }

      if (cmd === "contact") {
        return {
          output: (
            <TerminalPanel
              title="CONTACT // CHANNELS"
              footer="CLICK CHANNEL TO OPEN"
            >
              <div className="space-y-1">
                <div>
                  <span className="text-crt-green-dim">EMAIL: </span>
                  <a
                    href={`mailto:${profile.contact.email}`}
                    className="text-primary hover:bg-primary hover:text-background px-1 transition-colors"
                  >
                    {profile.contact.email}
                  </a>
                </div>
                <div>
                  <span className="text-crt-green-dim">GITHUB: </span>
                  <a
                    href={profile.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:bg-primary hover:text-background px-1 transition-colors"
                  >
                    {profile.contact.github}
                  </a>
                </div>
                <div>
                  <span className="text-crt-green-dim">LINKEDIN: </span>
                  <a
                    href={profile.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:bg-primary hover:text-background px-1 transition-colors"
                  >
                    {profile.contact.linkedin}
                  </a>
                </div>
              </div>
            </TerminalPanel>
          ),
        }
      }

      if (cmd === "history") {
        if (cmdHistory.length === 0) {
          return {
            output: (
              <span className="text-crt-green-dim">
                NO COMMANDS IN HISTORY YET.
              </span>
            ),
          }
        }
        return {
          output: (
            <TerminalPanel title="HISTORY" footer="UP-DOWN ARROWS TO RECALL">
              <div className="space-y-0.5">
                {cmdHistory.map((h, i) => (
                  <div key={i}>
                    <span className="text-crt-green-dim mr-3">
                      {String(i + 1).padStart(2, " ")}
                    </span>
                    <span className="text-primary">{h}</span>
                  </div>
                ))}
              </div>
            </TerminalPanel>
          ),
        }
      }

      if (
        cmd === "./space-shooter.exe" ||
        (cmd === "run" && argLower === "space-shooter.exe")
      ) {
        return {
          output: (
            <span className="text-primary">
              LAUNCHING SPACE-SHOOTER.EXE ...
            </span>
          ),
          openGame: true,
        }
      }

      if (cmd === "game") {
        if (argLower === "scores") {
          const { highScore, lastScore } = readStoredScores()
          return {
            output: (
              <TerminalPanel
                title="SPACE-SHOOTER // SCORES"
                footer="RUN 'GAME' TO PLAY"
              >
                <div className="space-y-1">
                  <div>
                    <span className="text-crt-green-dim">HIGH SCORE: </span>
                    <span className="text-primary font-bold">{highScore}</span>
                  </div>
                  <div>
                    <span className="text-crt-green-dim">LAST SCORE: </span>
                    <span className="text-primary font-bold">{lastScore}</span>
                  </div>
                </div>
              </TerminalPanel>
            ),
          }
        }
        if (argLower === "help") {
          return {
            output: (
              <TerminalPanel
                title="SPACE-SHOOTER // CONTROLS"
                footer="RUN 'GAME' TO LAUNCH"
              >
                <div className="space-y-1 text-crt-green-dim">
                  <div>
                    <span className="text-primary font-bold">← / → OR A / D:</span>{" "}
                    MOVE SHIP
                  </div>
                  <div>
                    <span className="text-primary font-bold">SPACE:</span> FIRE LASER
                  </div>
                  <div>
                    <span className="text-primary font-bold">P:</span> PAUSE / RESUME
                  </div>
                  <div>
                    <span className="text-primary font-bold">M:</span> TOGGLE SOUND
                  </div>
                  <div>
                    <span className="text-primary font-bold">ESC:</span> QUIT TO TERMINAL
                  </div>
                </div>
              </TerminalPanel>
            ),
          }
        }
        return {
          output: (
            <span className="text-primary">
              LAUNCHING SPACE-SHOOTER.EXE ...
            </span>
          ),
          openGame: true,
        }
      }

      if (cmd === "sudo") {
        if (argLower === "hire faiz") {
          return {
            output: (
              <TerminalPanel
                title="SUDO // ACCESS GRANTED"
                footer="DIRECT CHANNEL INITIALIZED"
              >
                <div className="space-y-2">
                  <div className="text-crt-amber font-bold">
                    ACCESS GRANTED. INITIATING DIRECT CONTACT CHANNEL...
                  </div>
                  <div className="space-y-1">
                    <div>
                      <span className="text-crt-green-dim">EMAIL: </span>
                      <a
                        href={`mailto:${profile.contact.email}`}
                        className="text-primary hover:bg-primary hover:text-background px-1"
                      >
                        {profile.contact.email}
                      </a>
                    </div>
                    <div>
                      <span className="text-crt-green-dim">GITHUB: </span>
                      <a
                        href={profile.contact.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:bg-primary hover:text-background px-1"
                      >
                        {profile.contact.github}
                      </a>
                    </div>
                    <div>
                      <span className="text-crt-green-dim">LINKEDIN: </span>
                      <a
                        href={profile.contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:bg-primary hover:text-background px-1"
                      >
                        {profile.contact.linkedin}
                      </a>
                    </div>
                  </div>
                </div>
              </TerminalPanel>
            ),
          }
        }
        return {
          output: (
            <span className="text-crt-amber">
              PERMISSION DENIED. TRY: SUDO HIRE FAIZ
            </span>
          ),
        }
      }

      const closest = commandFuse.search(cmd)
      if (closest.length > 0 && (closest[0].score ?? 1) <= 0.45) {
        return {
          output: (
            <span className="text-crt-amber">
              COMMAND NOT FOUND: {rawCmd}. DID YOU MEAN &apos;{closest[0].item}&apos;? TYPE &apos;HELP&apos; FOR A LIST.
            </span>
          ),
        }
      }

      return {
        output: (
          <span className="text-crt-amber">
            COMMAND NOT FOUND: {rawCmd}. TYPE &apos;HELP&apos; FOR A LIST.
          </span>
        ),
      }
    },
    [profile, resumeUrl, scrollToSection]
  )

  const runCommand = useCallback(
    (rawCommand: string) => {
      const trimmed = rawCommand.trim()
      const currentPrompt = formatPrompt(cwd)

      if (!trimmed) {
        setEntries((prev) => [
          ...prev,
          { id: nextIdRef.current++, prompt: currentPrompt, command: "", output: null },
        ])
        return
      }

      const nextHistory = [...history, trimmed]
      const result = renderCommandOutput(trimmed, cwd, nextHistory, runCommand)

      if (result.shouldClear) {
        setEntries([])
        setHistory(nextHistory)
        setHistoryIndex(-1)
        return
      }

      if (result.nextDir) {
        setCwd(result.nextDir)
      }

      setEntries((prev) => [
        ...prev,
        {
          id: nextIdRef.current++,
          prompt: currentPrompt,
          command: trimmed,
          output: result.output,
        },
      ])
      setHistory(nextHistory)
      setHistoryIndex(-1)
      if (result.openGame) {
        setIsGameOpen(true)
      }
    },
    [cwd, formatPrompt, history, renderCommandOutput]
  )

  const handleGameQuit = useCallback(
    (finalScore: number) => {
      setIsGameOpen(false)
      setGameAnnouncement("")
      setEntries((prev) => [
        ...prev,
        {
          id: nextIdRef.current++,
          prompt: formatPrompt(cwd),
          command: "game --exit",
          output: (
            <span className="text-crt-green-dim">
              GAME EXITED. SCORE: {finalScore}
            </span>
          ),
        },
      ])
      if (!isMobile) {
        window.setTimeout(() => {
          inputRef.current?.focus({ preventScroll: true })
        }, 0)
      }
    },
    [cwd, formatPrompt, isMobile]
  )

  const finishBootImmediately = useCallback(() => {
    setEntries((prev) => {
      const existingCount = prev.length
      const remaining = BOOT_COMMANDS.slice(existingCount)
      const added: TerminalEntry[] = remaining.map((cmd) => {
        const res = renderCommandOutput(cmd, "~", [], runCommand)
        return {
          id: nextIdRef.current++,
          prompt: formatPrompt("~"),
          command: cmd,
          output: res.output,
        }
      })
      return [...prev, ...added]
    })
    setBootIndex(BOOT_COMMANDS.length)
    setBootComplete(true)
    try {
      setHasBooted(true)
    } catch {
      // sessionStorage unavailable
    }
  }, [formatPrompt, renderCommandOutput, runCommand, setHasBooted])

  useEffect(() => {
    if (bootStartedRef.current) return
    bootStartedRef.current = true

    if (prefersReducedMotion || hasBooted) {
      finishBootImmediately()
    }
  }, [finishBootImmediately, hasBooted, prefersReducedMotion])

  const handleBootStepDone = useCallback(
    (step: BootStep) => {
      const res = renderCommandOutput(step, "~", [], runCommand)
      setEntries((prev) => [
        ...prev,
        {
          id: nextIdRef.current++,
          prompt: formatPrompt("~"),
          command: step,
          output: res.output,
        },
      ])

      setBootIndex((prev) => {
        const next = prev + 1
        if (next >= BOOT_COMMANDS.length) {
          setBootComplete(true)
          try {
            setHasBooted(true)
          } catch {
            // sessionStorage unavailable
          }
        }
        return next
      })
    },
    [formatPrompt, renderCommandOutput, runCommand, setHasBooted]
  )

  useEffect(() => {
    if (!isGameOpen) return
    const preventScrollKeys = (e: KeyboardEvent) => {
      if (
        e.key === " " ||
        e.code === "Space" ||
        e.key === "ArrowUp" ||
        e.key === "ArrowDown" ||
        e.key === "ArrowLeft" ||
        e.key === "ArrowRight"
      ) {
        e.preventDefault()
      }
    }
    window.addEventListener("keydown", preventScrollKeys, {
      capture: true,
      passive: false,
    })
    return () => {
      window.removeEventListener("keydown", preventScrollKeys, { capture: true })
    }
  }, [isGameOpen])

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight
    }
  }, [entries, bootComplete, bootIndex])

  const handleContainerInteraction = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!bootComplete) {
      finishBootImmediately()
    }
    if (isGameOpen) return
    const target = e.target as HTMLElement | null
    if (target?.closest("button, a")) return
    if (!isMobile) {
      inputRef.current?.focus({ preventScroll: true })
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!bootComplete) {
      finishBootImmediately()
      return
    }

    if (e.ctrlKey && e.key.toLowerCase() === "l") {
      e.preventDefault()
      setEntries([])
      return
    }

    if (e.key === "Enter") {
      e.preventDefault()
      runCommand(inputValue)
      setInputValue("")
      return
    }

    if (e.key === "ArrowUp") {
      e.preventDefault()
      if (history.length === 0) return
      const nextIdx =
        historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1)
      setHistoryIndex(nextIdx)
      setInputValue(history[nextIdx])
      return
    }

    if (e.key === "ArrowDown") {
      e.preventDefault()
      if (historyIndex === -1) return
      const nextIdx = historyIndex + 1
      if (nextIdx >= history.length) {
        setHistoryIndex(-1)
        setInputValue("")
      } else {
        setHistoryIndex(nextIdx)
        setInputValue(history[nextIdx])
      }
      return
    }

    if (e.key === "Tab") {
      e.preventDefault()
      const { completed, candidates } = getTabCompletions(inputValue)
      if (completed) {
        setInputValue(completed)
      } else if (candidates.length > 1) {
        setEntries((prev) => [
          ...prev,
          {
            id: nextIdRef.current++,
            prompt: formatPrompt(cwd),
            command: inputValue,
            output: (
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-crt-green-dim">
                {candidates.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
            ),
          },
        ])
      }
    }
  }

  const currentBootCmd =
    !bootComplete && bootIndex < BOOT_COMMANDS.length
      ? BOOT_COMMANDS[bootIndex]
      : null

  return (
    <div className="crt-monitor font-terminal">
      <CrtWarpFilter />

      <div className="flex items-center justify-between px-2 mb-2 text-xs md:text-sm text-crt-green-dim tracking-widest uppercase">
        <span>FAIZ / IN COMMUNICATION</span>
        <a
          href={resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-primary hover:underline transition-colors"
        >
          RESUME.PDF ↓
        </a>
      </div>

      <div className="crt-bezel">
        <div
          onClick={handleContainerInteraction}
          onKeyDown={!bootComplete ? () => finishBootImmediately() : undefined}
          className="crt-screen"
        >
          <div className="crt-overlay-scanlines" aria-hidden="true" />
          <div className="crt-overlay-vignette" aria-hidden="true" />
          <div className="crt-roll-bar" aria-hidden="true" />

          <div className="crt-screen-warp text-base md:text-lg">
            <div className="flex items-center justify-between px-4 md:px-6 py-2.5 border-b border-primary/40 bg-primary/5 text-xs md:text-sm text-crt-green-dim">
              <div className="flex items-center gap-2">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-crt-amber/80" />
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-crt-green-dim" />
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-primary" />
                <span className="ml-2 text-primary font-bold">
                  FAIZ@PORTFOLIO: {cwd}
                </span>
              </div>
              {!bootComplete && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    finishBootImmediately()
                  }}
                  className="text-xs text-crt-green-dim hover:text-primary cursor-pointer"
                >
                  [SKIP]
                </button>
              )}
            </div>

            <div
              ref={outputRef}
              aria-live="polite"
              className="crt-scroll p-4 md:p-7 space-y-4 max-h-[60vh] overflow-y-auto"
            >
              <div className="sr-only" aria-live="polite">
                {gameAnnouncement}
              </div>

              {isGameOpen ? (
                <SpaceShooter
                  onQuit={handleGameQuit}
                  onAnnounce={setGameAnnouncement}
                />
              ) : (
                <>
                  {entries.map((entry) => (
                    <div key={entry.id} className="space-y-2">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="text-primary font-bold select-none">
                          {entry.prompt}
                        </span>
                        <span className="text-primary">{entry.command}</span>
                      </div>
                      {entry.output && <div className="pl-1">{entry.output}</div>}
                    </div>
                  ))}

                  {currentBootCmd && (
                    <div className="flex items-baseline gap-2">
                      <span className="text-primary font-bold select-none">
                        {formatPrompt("~")}
                      </span>
                      <TypeAnimation
                        key={currentBootCmd}
                        sequence={[
                          currentBootCmd,
                          currentBootCmd === "neofetch" ? 550 : 320,
                          () => handleBootStepDone(currentBootCmd),
                        ]}
                        speed={45}
                        cursor
                        repeat={0}
                        className="text-primary"
                      />
                    </div>
                  )}

                  {bootComplete && (
                    <>
                      <p className="text-xs md:text-sm text-crt-green-dim">
                        {BOOT_HINT}
                      </p>
                      <div className="flex items-center gap-2">
                        <label
                          htmlFor="terminal-input"
                          className="text-primary font-bold select-none shrink-0"
                        >
                          {formatPrompt(cwd)}
                        </label>
                        <div className="relative flex-1 flex items-center">
                          <input
                            ref={inputRef}
                            id="terminal-input"
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={handleKeyDown}
                            aria-label="Terminal command input"
                            autoCapitalize="none"
                            autoComplete="off"
                            autoCorrect="off"
                            spellCheck={false}
                            className="w-full bg-transparent text-primary caret-primary focus:outline-none font-terminal uppercase tracking-[0.08em] text-base md:text-lg"
                          />
                          {inputValue === "" && (
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute left-0 w-2.5 h-5 bg-primary animate-pulse"
                            />
                          )}
                        </div>
                      </div>
                    </>
                  )}
                </>
              )}
            </div>

            {isMobile && bootComplete && !isGameOpen && (
              <div className="border-t border-primary/40 px-3 py-2.5 flex gap-2 overflow-x-auto bg-primary/5">
                {MOBILE_CHIPS.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      runCommand(chip.command)
                    }}
                    className="shrink-0 px-2.5 py-1 text-xs border border-primary/70 rounded-xs text-primary bg-background hover:bg-primary hover:text-background focus-visible:bg-primary focus-visible:text-background transition-colors cursor-pointer"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
