"use client"

import type { Project } from "@/lib/data"
import { LiteYouTube } from "@/components/lite-youtube"
import { ChevronDown, ChevronRight } from "lucide-react"

interface ProjectCardProps {
  project: Project
  expanded: boolean
  onToggle: () => void
}

export function ProjectCard({
  project,
  expanded,
  onToggle,
}: ProjectCardProps) {
  const metricText = project.metric

  return (
    <article
      id={`project-${project.id}`}
      className={`scroll-mt-20 bg-card border rounded transition-colors ${
        expanded ? "border-border" : "border-border/80 hover:border-term/60"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        className="w-full text-left px-5 py-4 flex items-start justify-between gap-4 cursor-pointer"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3 className="text-base md:text-lg font-bold text-foreground">
              {project.title}
            </h3>
            {metricText && (
              <span className="text-xs text-term border border-term/40 bg-accent px-2 py-0.5 rounded whitespace-nowrap">
                {metricText}
              </span>
            )}
          </div>
          <p className="text-sm text-muted-foreground mt-1">{project.problem}</p>
        </div>

        <span className="text-muted-foreground mt-1 shrink-0">
          {expanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
        </span>
      </button>

      {expanded && (
        <div className="px-5 pb-5 pt-1 border-t border-border/60 space-y-4">
          <div className="flex flex-wrap gap-1.5 pt-3">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs text-muted-foreground bg-secondary border border-border px-2 py-0.5 rounded"
              >
                {tag}
              </span>
            ))}
          </div>

          <ul className="text-sm text-muted-foreground space-y-1.5 list-disc pl-5">
            {project.description.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          {project.youtubeId && (
            <div className="max-w-xl">
              <LiteYouTube videoId={project.youtubeId} title={project.title} />
            </div>
          )}

          <div className="flex flex-wrap gap-4 pt-1 text-xs md:text-sm font-medium">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-term hover:underline"
              >
                [repo]
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-term hover:underline"
              >
                [demo]
              </a>
            )}
            {project.pypiUrl && (
              <a
                href={project.pypiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-term hover:underline"
              >
                [pypi]
              </a>
            )}
            {project.youtubeId && (
              <a
                href={`https://www.youtube.com/watch?v=${project.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-term hover:underline"
              >
                [video]
              </a>
            )}
          </div>
        </div>
      )}
    </article>
  )
}
