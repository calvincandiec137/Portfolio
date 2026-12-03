import { achievements } from "@/lib/data"

function shortHash(input: string, index: number): string {
  let hash = 0x811c9dc5 ^ index
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return (hash >>> 0).toString(16).padStart(7, "0").slice(0, 7)
}

export function Achievements() {
  return (
    <section id="milestones" className="py-20 border-b border-border scroll-mt-16">
      <div className="max-w-5xl mx-auto px-5">
        <p className="text-xs text-accent mb-2 font-mono">~/milestones $ git log --oneline</p>
        <h2 className="text-3xl mb-10 text-primary heading-glow border-l-4 border-primary pl-4 uppercase tracking-wide">
          05. Milestones
        </h2>

        <div className="space-y-4">
          {achievements.map((item, i) => {
            const commitHash = shortHash(`${item.date}-${item.title}`, i)
            return (
              <div
                key={i}
                className="bg-card border border-border p-4 rounded hover:border-accent transition-colors"
              >
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
                  <span className="text-crt-amber font-mono">{commitHash}</span>
                  <span className="text-muted-foreground font-mono">[{item.date}]</span>
                  <h3 className="text-base md:text-lg text-primary font-bold">
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline inline-flex items-center gap-1.5"
                      >
                        <span>{item.title}</span>
                        <span className="text-sm">↗</span>
                      </a>
                    ) : (
                      item.title
                    )}
                  </h3>
                </div>
                <p className="text-sm md:text-base text-foreground mt-2 pl-0 md:pl-20">
                  {item.description}
                </p>
                {item.url && (
                  <div className="mt-2 pl-0 md:pl-20">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs uppercase tracking-wide font-bold text-primary hover:underline transition-colors"
                    >
                      {">"} {item.linkText || "View_Paper"}
                    </a>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
