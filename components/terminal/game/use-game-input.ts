import { useCallback, useEffect, useRef } from "react"
import type React from "react"

export interface GameInputState {
  left: boolean
  right: boolean
  fire: boolean
  pointerTargetX: number | null
}

interface UseGameInputOptions {
  enabled: boolean
  onTogglePause: () => void
  onToggleMute: () => void
  onQuit: () => void
  onRetry: () => void
}

export function useGameInput({
  enabled,
  onTogglePause,
  onToggleMute,
  onQuit,
  onRetry,
}: UseGameInputOptions) {
  const stateRef = useRef<GameInputState>({
    left: false,
    right: false,
    fire: false,
    pointerTargetX: null,
  })

  const callbacksRef = useRef({
    onTogglePause,
    onToggleMute,
    onQuit,
    onRetry,
  })

  useEffect(() => {
    callbacksRef.current = {
      onTogglePause,
      onToggleMute,
      onQuit,
      onRetry,
    }
  }, [onTogglePause, onToggleMute, onQuit, onRetry])

  useEffect(() => {
    if (!enabled) {
      stateRef.current = {
        left: false,
        right: false,
        fire: false,
        pointerTargetX: null,
      }
      return
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "ArrowLeft" ||
        e.key === "ArrowRight" ||
        e.key === "ArrowUp" ||
        e.key === "ArrowDown" ||
        e.key === " " ||
        e.code === "Space"
      ) {
        e.preventDefault()
      }

      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        stateRef.current.left = true
        stateRef.current.pointerTargetX = null
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        stateRef.current.right = true
        stateRef.current.pointerTargetX = null
      } else if (e.key === " " || e.code === "Space") {
        stateRef.current.fire = true
      } else if (!e.repeat && (e.key === "p" || e.key === "P")) {
        callbacksRef.current.onTogglePause()
      } else if (!e.repeat && (e.key === "m" || e.key === "M")) {
        callbacksRef.current.onToggleMute()
      } else if (!e.repeat && e.key === "Escape") {
        e.preventDefault()
        callbacksRef.current.onQuit()
      } else if (!e.repeat && e.key === "Enter") {
        e.preventDefault()
        callbacksRef.current.onRetry()
      }
    }

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        stateRef.current.left = false
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        stateRef.current.right = false
      } else if (e.key === " " || e.code === "Space") {
        stateRef.current.fire = false
      }
    }

    const onBlur = () => {
      stateRef.current.left = false
      stateRef.current.right = false
      stateRef.current.fire = false
      stateRef.current.pointerTargetX = null
    }

    window.addEventListener("keydown", onKeyDown, { capture: true, passive: false })
    window.addEventListener("keyup", onKeyUp)
    window.addEventListener("blur", onBlur)

    return () => {
      window.removeEventListener("keydown", onKeyDown, { capture: true })
      window.removeEventListener("keyup", onKeyUp)
      window.removeEventListener("blur", onBlur)
    }
  }, [enabled])

  const setVirtualLeft = useCallback((active: boolean) => {
    stateRef.current.left = active
    if (active) stateRef.current.pointerTargetX = null
  }, [])

  const setVirtualRight = useCallback((active: boolean) => {
    stateRef.current.right = active
    if (active) stateRef.current.pointerTargetX = null
  }, [])

  const setVirtualFire = useCallback((active: boolean) => {
    stateRef.current.fire = active
  }, [])

  const handlePointerUpdate = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>, gameWidth: number) => {
      const rect = e.currentTarget.getBoundingClientRect()
      if (rect.width <= 0) return
      const ratio = (e.clientX - rect.left) / rect.width
      stateRef.current.pointerTargetX = Math.max(
        0,
        Math.min(gameWidth, ratio * gameWidth)
      )
    },
    []
  )

  const handlePointerEnd = useCallback(() => {
    stateRef.current.pointerTargetX = null
    stateRef.current.fire = false
  }, [])

  return {
    stateRef,
    setVirtualLeft,
    setVirtualRight,
    setVirtualFire,
    handlePointerUpdate,
    handlePointerEnd,
  }
}
