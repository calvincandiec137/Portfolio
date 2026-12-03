import { CRT_AMBER, CRT_GREEN, CRT_GREEN_DIM } from "./game-config"

export const PLAYER_BITMAP = [
  ".....1.....",
  "....111....",
  "....111....",
  ".111111111.",
  "11111111111",
  "11111111111",
  "111.111.111",
]

export const SCOUT_BITMAP = [
  "...11...",
  "..1111..",
  ".111111.",
  "11.11.11",
  "11111111",
  "..1..1..",
  ".1.11.1.",
  "1.1..1.1",
]

export const RAIDER_BITMAP = [
  "..1.....1..",
  "...1...1...",
  "..1111111..",
  ".11.111.11.",
  "11111111111",
  "1.1111111.1",
  "1.1.....1.1",
  "...11.11...",
]

export const TANK_BITMAP = [
  "..11111111..",
  ".1111111111.",
  "111111111111",
  "111..11..111",
  "111111111111",
  "...11..11...",
  "..11.11.11..",
  "11........11",
]

export const UFO_BITMAP = [
  "....111111....",
  "..1111111111..",
  ".111111111111.",
  "11.11.11.11.11",
  "11111111111111",
  "..111....111..",
  "...1......1...",
]

export const POWERUP_BITMAP = [
  ".11111.",
  "1..1..1",
  "1.111.1",
  "1..1..1",
  "1.....1",
  ".11111.",
]

export function bitmapToDataUrl(
  bitmap: string[],
  color: string,
  pixelScale = 2
): string {
  const height = bitmap.length
  const width = bitmap[0]?.length ?? 1
  const canvas = document.createElement("canvas")
  canvas.width = width * pixelScale
  canvas.height = height * pixelScale
  const ctx = canvas.getContext("2d")
  if (!ctx) return ""

  ctx.imageSmoothingEnabled = false
  ctx.fillStyle = color
  for (let y = 0; y < height; y++) {
    const row = bitmap[y]
    for (let x = 0; x < row.length; x++) {
      if (row[x] === "1") {
        ctx.fillRect(x * pixelScale, y * pixelScale, pixelScale, pixelScale)
      }
    }
  }
  return canvas.toDataURL("image/png")
}

export function drawBitmap(
  ctx: CanvasRenderingContext2D,
  bitmap: string[],
  centerX: number,
  centerY: number,
  color: string,
  pixelScale = 2
): void {
  const rows = bitmap.length
  const cols = bitmap[0]?.length ?? 0
  const startX = Math.round(centerX - (cols * pixelScale) / 2)
  const startY = Math.round(centerY - (rows * pixelScale) / 2)
  ctx.fillStyle = color
  for (let y = 0; y < rows; y++) {
    const row = bitmap[y]
    for (let x = 0; x < row.length; x++) {
      if (row[x] === "1") {
        ctx.fillRect(
          startX + x * pixelScale,
          startY + y * pixelScale,
          pixelScale,
          pixelScale
        )
      }
    }
  }
}

export const SPRITE_COLORS = {
  player: CRT_GREEN,
  scout: CRT_GREEN,
  raider: CRT_GREEN_DIM,
  tank: CRT_GREEN_DIM,
  ufo: CRT_AMBER,
  powerup: CRT_GREEN,
}
