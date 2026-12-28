"use client"

import { useEffect, useState } from "react"
import { projects } from "@/lib/data"
import { ProjectCard } from "@/components/project-card"

const featuredIds = projects.filter((p) => p.featured).map((p) => p.id)

export function Projects() {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(featuredIds)
  )

  const featured = projects.filter((p) => p.featured)
  const more = projects.filter((p) => !p.featured)

  const allExpanded = expandedIds.size === projects.length

  const toggleProject = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIds(new Set())
    } else {
      setExpandedIds(new Set(projects.map((p) => p.id)))
    }
  }

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ id?: string }>).detail
      if (!detail?.id) return
      setExpandedIds((prev) => {
        const next = new Set(prev)
        next.add(detail.id!)
        return next
      })
    }
    window.addEventListener("portfolio:open-project", handler)
    return () => window.removeEventListener("portfolio:open-project", handler)
  }, [])

  return (
    <section id="projects" className="py-20 border-b border-border scroll-mt-16">
      <div className="max-w-5xl mx-auto px-5">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <h2 className="text-2xl md:text-3xl text-foreground border-l-4 border-term pl-4 tracking-wide">
            02. projects/
          </h2>
          <button
            type="button"
            onClick={toggleAll}
            className="text-xs border border-border hover:border-term text-muted-foreground hover:text-term px-3 py-1.5 rounded transition-colors cursor-pointer"
          >
            {allExpanded ? "collapse all" : "expand all"}
          </button>
        </div>

        <div className="space-y-4">
          {featured.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              expanded={expandedIds.has(project.id)}
              onToggle={() => toggleProject(project.id)}
            />
          ))}
        </div>

        {more.length > 0 && (
          <div className="mt-10">
            <div className="text-sm text-muted-foreground mb-4 flex items-center gap-2">
              <span className="text-term">$</span>
              <span>ls ~/projects/more</span>
            </div>
            <div className="space-y-2.5">
              {more.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  expanded={expandedIds.has(project.id)}
                  onToggle={() => toggleProject(project.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
