"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Pause, Play, RotateCcw } from "lucide-react"

const SCROLL_SPEED_PX_PER_SEC = 65
const SCROLL_KEYS = new Set([
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Space",
  "Home",
  "End",
])

export function TourScroll() {
  const [isTouring, setIsTouring] = useState(false)
  const [interrupted, setInterrupted] = useState(false)
  const [atBottom, setAtBottom] = useState(false)

  const rafIdRef = useRef<number | null>(null)
  const lastTimeRef = useRef<number | null>(null)
  const virtualYRef = useRef<number>(0)

  const stopTour = useCallback((wasUserInterrupt: boolean) => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current)
      rafIdRef.current = null
    }
    lastTimeRef.current = null
    setIsTouring(false)
    setInterrupted(wasUserInterrupt)
  }, [])

  // Track whether the user is at the bottom of the page
  useEffect(() => {
    const checkBottom = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight
      setAtBottom(maxScroll > 0 && window.scrollY >= maxScroll - 4)
    }
    checkBottom()
    window.addEventListener("scroll", checkBottom, { passive: true })
    window.addEventListener("resize", checkBottom, { passive: true })
    return () => {
      window.removeEventListener("scroll", checkBottom)
      window.removeEventListener("resize", checkBottom)
    }
  }, [])

  useEffect(() => {
    if (!isTouring) return

    virtualYRef.current = window.scrollY
    lastTimeRef.current = null

    const handleUserInterrupt = () => {
      stopTour(true)
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (SCROLL_KEYS.has(e.code)) {
        stopTour(true)
      }
    }

    // Detects scrollbar dragging with cursor or anchor jumps
    const handleScroll = () => {
      if (Math.abs(window.scrollY - virtualYRef.current) > 8) {
        stopTour(true)
      }
    }

    window.addEventListener("wheel", handleUserInterrupt, { passive: true })
    window.addEventListener("touchstart", handleUserInterrupt, { passive: true })
    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("scroll", handleScroll, { passive: true })

    const step = (timestamp: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = timestamp
      }
      const dt = Math.min((timestamp - lastTimeRef.current) / 1000, 0.1)
      lastTimeRef.current = timestamp

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight

      if (virtualYRef.current >= maxScroll - 1) {
        window.scrollTo({ top: maxScroll, behavior: "instant" })
        setAtBottom(true)
        stopTour(false)
        return
      }

      const nextY = Math.min(
        virtualYRef.current + SCROLL_SPEED_PX_PER_SEC * dt,
        maxScroll
      )
      virtualYRef.current = nextY
      window.scrollTo({ top: nextY, behavior: "instant" })

      rafIdRef.current = requestAnimationFrame(step)
    }

    rafIdRef.current = requestAnimationFrame(step)

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current)
        rafIdRef.current = null
      }
      window.removeEventListener("wheel", handleUserInterrupt)
      window.removeEventListener("touchstart", handleUserInterrupt)
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("scroll", handleScroll)
    }
  }, [isTouring, stopTour])

  const handleToggle = () => {
    if (isTouring) {
      stopTour(false)
      return
    }

    if (atBottom) {
      window.scrollTo({ top: 0, behavior: "instant" })
      virtualYRef.current = 0
      setAtBottom(false)
    }

    setInterrupted(false)
    setIsTouring(true)
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2">
      {interrupted && !isTouring && (
        <span className="hidden sm:inline-block bg-card/95 border border-border px-2.5 py-1.5 text-xs text-muted-foreground rounded backdrop-blur-sm">
          tour paused
        </span>
      )}
      <button
        type="button"
        onClick={handleToggle}
        aria-label={
          isTouring
            ? "Pause auto-scroll tour"
            : atBottom
              ? "Restart auto-scroll tour from top"
              : "Start auto-scroll tour"
        }
        className="flex items-center gap-2 bg-card/95 border border-border px-3.5 py-2 text-xs uppercase tracking-wide text-foreground hover:border-primary hover:text-primary transition-colors rounded shadow-lg backdrop-blur-sm cursor-pointer"
      >
        {isTouring ? (
          <>
            <Pause size={14} className="text-primary" />
            <span>Pause Tour</span>
          </>
        ) : atBottom ? (
          <>
            <RotateCcw size={14} className="text-primary" />
            <span>Replay Tour</span>
          </>
        ) : (
          <>
            <Play size={14} className="text-primary" />
            <span>{interrupted ? "Resume Tour" : "Auto Tour"}</span>
          </>
        )}
      </button>
    </div>
  )
}
