import { ZZFX, zzfx } from "zzfx"

let muted = true
const activeSources = new Set<AudioBufferSourceNode>()

export function isSoundMuted(): boolean {
  return muted
}

export function setSoundMuted(nextMuted: boolean): void {
  muted = nextMuted
  if (muted) {
    stopAllSounds()
    if (ZZFX.audioContext.state === "running") {
      void ZZFX.audioContext.suspend().catch(() => {})
    }
  } else if (ZZFX.audioContext.state === "suspended") {
    void ZZFX.audioContext.resume().catch(() => {})
  }
}

export function stopAllSounds(): void {
  for (const source of activeSources) {
    try {
      source.stop()
      source.disconnect()
    } catch {
    }
  }
  activeSources.clear()
}

function playParams(params: (number | undefined)[]): void {
  if (muted) return
  try {
    if (ZZFX.audioContext.state === "suspended") {
      void ZZFX.audioContext.resume().catch(() => {})
    }
    const node = zzfx(...params)
    activeSources.add(node)
    node.onended = () => {
      activeSources.delete(node)
    }
  } catch {
  }
}

export function playShootSound(): void {
  playParams([0.35, 0, 720, 0.01, 0.03, 0.08, 1, 1.2, -18, 0, 0, 0, 0, 0, 0, 0, 0, 0.7, 0.01])
}

export function playEnemyHitSound(): void {
  playParams([0.45, 0, 260, 0.01, 0.04, 0.14, 3, 1.4, -12, 0, 0, 0, 0, 0.4, 0, 0.2, 0, 0.6, 0.02])
}

export function playPlayerHitSound(): void {
  playParams([0.6, 0, 140, 0.01, 0.08, 0.26, 4, 1.8, -8, 0, 0, 0, 0, 0.8, 0, 0.3, 0, 0.5, 0.05])
}

export function playPowerUpSound(): void {
  playParams([0.4, 0, 440, 0.01, 0.06, 0.16, 1, 1, 14, 0, 220, 0.06, 0, 0, 0, 0, 0, 0.8, 0.02])
}

export function playGameOverSound(): void {
  playParams([0.55, 0, 220, 0.02, 0.18, 0.45, 2, 1.2, -6, -0.5, -60, 0.18, 0, 0.2, 0, 0.1, 0, 0.6, 0.08])
}
