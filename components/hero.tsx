import { profile } from "@/lib/data"
import { Terminal } from "@/components/terminal/terminal"

export function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center border-b border-border pt-20 pb-20"
    >
      <div className="w-full max-w-5xl mx-auto px-5">
        <div className="mb-6">
          <p className="text-xs text-accent mb-1 font-mono">01. ~/portfolio</p>
          <h1 className="text-3xl md:text-5xl font-extrabold text-primary heading-glow">
            {profile.name}
          </h1>
          <h2 className="text-lg md:text-xl text-muted-foreground mt-1">
            {profile.title}
          </h2>
        </div>

        <Terminal />
      </div>
    </section>
  )
}
