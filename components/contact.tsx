import { profile } from "@/lib/data"
import { Github, Linkedin, Mail } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="py-20 scroll-mt-16">
      <div className="max-w-5xl mx-auto px-5 text-left">
        <h2 className="text-2xl md:text-3xl mb-8 text-foreground border-l-4 border-term pl-4 tracking-wide">
          04. contact/
        </h2>

        <p className="text-muted-foreground max-w-lg mb-8 leading-relaxed">
          Currently open for internships, full-time roles, and collaborative projects involving RAG, backend systems, or low-latency trading infrastructure.
        </p>

        <div className="flex flex-wrap gap-6">
          <a
            href={`mailto:${profile.contact.email}`}
            className="flex items-center gap-2 text-muted-foreground hover:text-term transition-colors"
          >
            <Mail size={18} />
            <span className="text-sm">{profile.contact.email}</span>
          </a>
          <a
            href={profile.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted-foreground hover:text-term transition-colors"
          >
            <Github size={18} />
            <span className="text-sm">GitHub</span>
          </a>
          <a
            href={profile.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted-foreground hover:text-term transition-colors"
          >
            <Linkedin size={18} />
            <span className="text-sm">LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  )
}
