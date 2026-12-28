import { profile } from "@/lib/data"
import { InteractiveTerminal } from "@/components/interactive-terminal"
import type { LiveStats } from "@/lib/live-stats"

interface HeroProps {
  liveStats: LiveStats
}

export function Hero({ liveStats }: HeroProps) {
  return (
    <section id="home" className="min-h-[90vh] flex items-center border-b border-border pt-16">
      <div className="max-w-5xl mx-auto w-full px-5 py-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-2 text-foreground tracking-tight">
          {profile.name}
        </h1>
        <h2 className="text-xl md:text-2xl text-muted-foreground mb-5">{profile.title}</h2>
        <p className="max-w-2xl text-muted-foreground mb-8 leading-relaxed">{profile.bio}</p>

        <InteractiveTerminal latestCommit={liveStats.latestCommit} />

        <div className="mt-7 flex gap-3 flex-wrap">
          <a
            href="#projects"
            className="px-5 py-2.5 border border-term text-term text-sm hover:bg-term hover:text-background transition-colors"
          >
            projects/
          </a>
          <a
            href="#contact"
            className="px-5 py-2.5 border border-border text-foreground text-sm hover:border-term hover:text-term transition-colors"
          >
            contact/
          </a>
        </div>
      </div>
    </section>
  )
}
