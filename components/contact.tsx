import { profile } from "@/lib/data"
import { Github, Linkedin, Mail } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="py-20 scroll-mt-16">
      <div className="max-w-5xl mx-auto px-5 text-left">
        <p className="text-xs text-accent mb-2 font-mono">~/contact $ ls -la</p>
        <h2 className="text-3xl mb-10 text-primary heading-glow border-l-4 border-primary pl-4 uppercase tracking-wide text-left">
          06. Contact
        </h2>

        <p className="text-foreground max-w-md mx-auto mb-10 text-center">
          Currently open for internships and collaborative projects involving RAG, backend systems, or algorithmic trading.
        </p>

        <div className="flex justify-center gap-6 flex-wrap">
          <a
            href={`mailto:${profile.contact.email}`}
            className="flex items-center gap-2 text-primary hover:underline transition-colors"
          >
            <Mail size={20} />
            <span className="text-sm">{profile.contact.email}</span>
          </a>
          <a
            href={profile.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-primary hover:underline transition-colors"
          >
            <Github size={20} />
            <span className="text-sm">GitHub</span>
          </a>
          <a
            href={profile.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-primary hover:underline transition-colors"
          >
            <Linkedin size={20} />
            <span className="text-sm">LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  )
}
