export const GAME_WIDTH = 480
export const GAME_HEIGHT = 300

export const CRT_BG_HEX = "#030a05"
export const CRT_BG_RGB: [number, number, number] = [3, 10, 5]
export const CRT_GREEN = "#33ff66"
export const CRT_GREEN_DIM = "#24b44e"
export const CRT_AMBER = "#ffb000"

export const HIGH_SCORE_STORAGE_KEY = "crt_space_shooter_hi"
export const LAST_SCORE_STORAGE_KEY = "crt_space_shooter_last"

export const INITIAL_LIVES = 3
export const PLAYER_SPEED = 190
export const PLAYER_FIRE_COOLDOWN = 0.28
export const RAPID_FIRE_COOLDOWN = 0.12
export const RAPID_FIRE_DURATION = 6
export const PLAYER_BULLET_SPEED = 320
export const ENEMY_BULLET_SPEED_BASE = 135
export const STAR_COUNT = 26

export type EnemyKind = "scout" | "raider" | "tank"

export interface WaveConfig {
  rows: number
  cols: number
  stepInterval: number
  stepX: number
  stepY: number
  fireCooldown: number
  bulletSpeed: number
}

export function getWaveConfig(wave: number, reducedMotion: boolean): WaveConfig {
  const clamped = Math.max(1, wave)
  const rows = Math.min(4, 3 + Math.floor((clamped - 1) / 2))
  const cols = Math.min(9, 7 + Math.floor((clamped - 1) / 3))
  const baseStep = Math.max(0.22, 0.72 - (clamped - 1) * 0.07)
  const stepInterval = reducedMotion ? Math.max(baseStep * 1.45, 0.55) : baseStep

  return {
    rows,
    cols,
    stepInterval,
    stepX: 10,
    stepY: 12,
    fireCooldown: Math.max(0.45, 1.35 - (clamped - 1) * 0.12),
    bulletSpeed: Math.min(240, ENEMY_BULLET_SPEED_BASE + (clamped - 1) * 14),
  }
}

export const ENEMY_POINTS: Record<EnemyKind, number> = {
  scout: 30,
  raider: 20,
  tank: 10,
}

export const UFO_POINTS = 100

export function readStoredScores(): { highScore: number; lastScore: number } {
  try {
    const rawHi = window.localStorage.getItem(HIGH_SCORE_STORAGE_KEY)
    const rawLast = window.localStorage.getItem(LAST_SCORE_STORAGE_KEY)
    const highScore = rawHi ? Math.max(0, Number.parseInt(rawHi, 10) || 0) : 0
    const lastScore = rawLast ? Math.max(0, Number.parseInt(rawLast, 10) || 0) : 0
    return { highScore, lastScore }
  } catch {
    return { highScore: 0, lastScore: 0 }
  }
}

export function writeStoredScores(score: number): {
  highScore: number
  lastScore: number
} {
  const safeScore = Math.max(0, Math.floor(score))
  const current = readStoredScores()
  const nextHigh = Math.max(current.highScore, safeScore)
  try {
    window.localStorage.setItem(LAST_SCORE_STORAGE_KEY, String(safeScore))
    window.localStorage.setItem(HIGH_SCORE_STORAGE_KEY, String(nextHigh))
  } catch {
    return { highScore: nextHigh, lastScore: safeScore }
  }
  return { highScore: nextHigh, lastScore: safeScore }
}
