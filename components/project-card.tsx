import type { Project } from "@/lib/data"
import { YouTubeLite } from "@/components/youtube-lite"

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="bg-card border border-border p-6 flex flex-col justify-between hover:border-primary hover:-translate-y-0.5 transition-all">
      <div>
        <h3 className="text-lg font-bold text-primary mb-1">{project.title}</h3>
        <p className="text-xs text-muted-foreground mb-4">{project.tech}</p>

        <ul className="text-sm text-foreground space-y-1.5 list-disc pl-5 mb-5">
          {project.description.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>

        {project.youtubeId && (
          <div className="mb-5">
            <YouTubeLite id={project.youtubeId} title={project.title} />
          </div>
        )}
      </div>

      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm uppercase tracking-wide font-bold text-primary hover:underline transition-colors"
        >
          {">"} GitHub_Repo
        </a>
      )}
    </div>
  )
}
