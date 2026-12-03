import { projects } from "@/lib/data"
import { ProjectCard } from "./project-card"

export function Projects() {
  return (
    <section id="projects" className="py-20 border-b border-border scroll-mt-16">
      <div className="max-w-5xl mx-auto px-5">
        <p className="text-xs text-accent mb-2 font-mono">~/projects $ ls -la</p>
        <h2 className="text-3xl mb-10 text-primary heading-glow border-l-4 border-primary pl-4 uppercase tracking-wide">
          04. Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
