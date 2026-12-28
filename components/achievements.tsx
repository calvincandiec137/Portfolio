import { achievements } from "@/lib/data"

export function Achievements() {
  return (
    <section id="achievements" className="py-20 border-b border-border scroll-mt-16">
      <div className="max-w-5xl mx-auto px-5">
        <h2 className="text-2xl md:text-3xl mb-6 text-foreground border-l-4 border-term pl-4 tracking-wide">
          03. achievements/
        </h2>

        <div className="text-sm text-muted-foreground mb-4 flex items-center gap-2">
          <span className="text-term">$</span>
          <span>git log --oneline</span>
        </div>

        <ul className="bg-card border border-border rounded divide-y divide-border/70">
          {achievements.map((item) => (
            <li
              key={item.hash}
              className="px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4 text-sm"
            >
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-term font-mono text-xs">{item.hash}</span>
                <span className="text-muted-foreground text-xs w-[4.5rem] shrink-0">{item.date}</span>
              </div>

              <div className="min-w-0 flex-1 flex flex-col md:flex-row md:items-center md:gap-2">
                <span className="text-foreground font-medium">{item.title}</span>
                <span className="text-muted-foreground text-xs md:text-sm truncate">
                  — {item.venue}
                </span>
              </div>

              {item.url && (
                <a
                  href={item.url}
                  target={item.url.startsWith("http") ? "_blank" : undefined}
                  rel={item.url.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="text-term hover:underline text-xs shrink-0"
                >
                  [{item.linkText || "link"}]
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
