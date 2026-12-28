"use client"

import { useEffect, useState } from "react"
import { profile } from "@/lib/data"
import { CommandPalette } from "@/components/command-palette"
import { Download, Menu, Search, X } from "lucide-react"

const navLinks = [
  { href: "#experience", id: "experience", label: "experience/" },
  { href: "#projects", id: "projects", label: "projects/" },
  { href: "#achievements", id: "achievements", label: "achievements/" },
  { href: "#contact", id: "contact", label: "contact/" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>("")
  const [paletteOpen, setPaletteOpen] = useState(false)

  useEffect(() => {
    const updateActive = () => {
      if (window.scrollY < 160) {
        setActiveId("")
        return
      }
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      if (nearBottom) {
        setActiveId(navLinks[navLinks.length - 1].id)
        return
      }
      let current = ""
      for (const link of navLinks) {
        const el = document.getElementById(link.id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= 180) {
          current = link.id
        }
      }
      setActiveId(current)
    }

    updateActive()
    window.addEventListener("scroll", updateActive, { passive: true })
    window.addEventListener("resize", updateActive)
    return () => {
      window.removeEventListener("scroll", updateActive)
      window.removeEventListener("resize", updateActive)
    }
  }, [])

  return (
    <>
      <nav className="fixed top-0 left-0 w-full bg-background/95 border-b border-border z-50 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-5 py-3.5 flex justify-between items-center gap-4">
          <a
            href="#home"
            className="font-bold text-base text-foreground hover:text-term transition-colors whitespace-nowrap"
          >
            <span className="text-term mr-1">~</span>/{profile.username}
          </a>

          <ul className="hidden md:flex items-center gap-5 text-sm">
            {navLinks.map((link) => {
              const isActive = activeId === link.id
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`transition-colors ${
                      isActive
                        ? "text-term font-medium"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
            <li>
              <a
                href={profile.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-term hover:text-foreground border border-border hover:border-term px-2.5 py-1 rounded text-xs transition-colors"
              >
                <span>resume.pdf</span>
                <Download size={13} />
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Open command palette"
                className="inline-flex items-center gap-2 text-foreground/75 hover:text-foreground border border-border hover:border-term px-3 py-1 rounded text-xs transition-colors cursor-pointer"
              >
                <Search size={12} />
                <span>⌘K</span>
              </button>
            </li>
          </ul>

          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              className="text-muted-foreground hover:text-term border border-border px-2 py-1 rounded text-xs"
            >
              ⌘K
            </button>
            <button
              type="button"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              className="text-foreground"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <ul className="md:hidden flex flex-col gap-3 px-5 pb-5 pt-2 bg-background border-b border-border text-sm">
            {navLinks.map((link) => {
              const isActive = activeId === link.id
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={
                      isActive ? "text-term font-medium" : "text-muted-foreground hover:text-foreground"
                    }
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
            <li className="pt-1">
              <a
                href={profile.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center gap-1.5 text-term border border-border px-2.5 py-1.5 rounded text-xs"
              >
                <span>resume.pdf</span>
                <Download size={13} />
              </a>
            </li>
          </ul>
        )}
      </nav>

      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
    </>
  )
}
