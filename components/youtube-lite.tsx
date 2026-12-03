"use client"

import LiteYouTubeEmbed from "react-lite-youtube-embed"
import "react-lite-youtube-embed/dist/LiteYouTubeEmbed.css"

interface YouTubeLiteProps {
  id: string
  title: string
}

export function YouTubeLite({ id, title }: YouTubeLiteProps) {
  return (
    <div className="yt-lite-crt aspect-video overflow-hidden rounded border border-border bg-background">
      <LiteYouTubeEmbed
        id={id}
        title={title}
        announce="Play video:"
        noCookie
        cookie={false}
        lazyLoad
        poster="hqdefault"
        aspectHeight={9}
        aspectWidth={16}
        adNetwork={false}
      />
    </div>
  )
}
