"use client"

import { useState } from "react"
import { Play } from "lucide-react"

interface LiteYouTubeProps {
  videoId: string
  title: string
}

export function LiteYouTube({ videoId, title }: LiteYouTubeProps) {
  const [loaded, setLoaded] = useState(false)
  const [thumbSrc, setThumbSrc] = useState(
    `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`
  )

  if (loaded) {
    return (
      <div className="aspect-video bg-background border border-border overflow-hidden rounded">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          title={title}
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => setLoaded(true)}
      aria-label={`Play demo video for ${title}`}
      className="group relative aspect-video w-full bg-background border border-border hover:border-term overflow-hidden rounded cursor-pointer block"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={thumbSrc}
        onError={() => setThumbSrc(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`)}
        alt={`${title} video thumbnail`}
        loading="lazy"
        className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity"
      />
      <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
        <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded border border-term bg-background/90 text-term text-xs font-medium group-hover:bg-term group-hover:text-background transition-colors">
          <Play size={14} className="fill-current" />
          <span>play video</span>
        </span>
      </div>
    </button>
  )
}
