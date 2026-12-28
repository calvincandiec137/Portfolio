import { profile } from "@/lib/data"

export interface LiveStats {
  latestCommit: string
}

function formatRelativeTime(isoDate: string): string {
  const diffMs = Date.now() - new Date(isoDate).getTime()
  const mins = Math.floor(diffMs / 60000)
  if (mins < 60) return `${Math.max(1, mins)}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 30) return `${days}d ago`
  const months = Math.floor(days / 30)
  return `${months}mo ago`
}

async function fetchLatestCommit(): Promise<string> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${profile.contact.githubUsername}/events/public?per_page=10`,
      {
        headers: {
          Accept: "application/vnd.github+json",
        },
        next: { revalidate: 3600 },
      }
    )
    if (!res.ok) return profile.terminal.fallbackTask
    const events: Array<{
      type: string
      created_at: string
      repo?: { name?: string }
    }> = await res.json()

    const push = events.find((e) => e.type === "PushEvent")
    if (!push || !push.repo?.name) return profile.terminal.fallbackTask

    const repoName = push.repo.name.split("/")[1] || push.repo.name
    return `last push: ${repoName} · ${formatRelativeTime(push.created_at)}`
  } catch {
    return profile.terminal.fallbackTask
  }
}

export async function getLiveStats(): Promise<LiveStats> {
  const latestCommit = await fetchLatestCommit()
  return { latestCommit }
}
