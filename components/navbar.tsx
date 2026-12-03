"use client"

import { useEffect, useState } from "react"
import { RESUME_URL, profile } from "@/lib/data"
import { Menu, X } from "lucide-react"

const navLinks = [
  { id: "experience", href: "#experience", label: "Experience" },
  { id: "skills", href: "#skills", label: "Tech Stack" },
  { id: "projects", href: "#projects", label: "Projects" },
  { id: "milestones", href: "#milestones", label: "Milestones" },
  { id: "contact", href: "#contact", label: "Contact" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>("")

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null)

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    )

    for (const section of sections) {
      observer.observe(section)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <nav className="fixed top-0 left-0 w-full bg-background/95 border-b border-border z-50 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-5 py-4 flex justify-between items-center">
        <a href="#home" className="font-bold text-lg text-primary heading-glow">
          ~/{profile.username}
        </a>

        <div className="hidden md:flex items-center gap-6 text-sm">
          <ul className="flex gap-5">
            {navLinks.map((link) => {
              const isActive = activeId === link.id
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`transition-colors ${
                      isActive
                        ? "text-primary font-bold underline underline-offset-4"
                        : "text-muted-foreground hover:text-primary"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-primary px-2.5 py-1 text-xs font-bold text-primary hover:bg-primary hover:text-primary-foreground transition-colors rounded"
          >
            resume.pdf ↓
          </a>
        </div>

        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className="md:hidden text-primary"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <ul className="md:hidden flex flex-col gap-4 px-5 pb-5 bg-background border-b border-border">
          {navLinks.map((link) => {
            const isActive = activeId === link.id
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`transition-colors ${
                    isActive
                      ? "text-primary font-bold"
                      : "text-muted-foreground hover:text-primary"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
          <li>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border border-primary px-2.5 py-1 text-xs font-bold text-primary hover:bg-primary hover:text-primary-foreground transition-colors rounded"
              onClick={() => setIsOpen(false)}
            >
              resume.pdf ↓
            </a>
          </li>
        </ul>
      )}
    </nav>
  )
}
