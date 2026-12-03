"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import type React from "react"
import { useMediaQuery } from "usehooks-ts"
import {
  CRT_AMBER,
  CRT_BG_HEX,
  CRT_GREEN,
  CRT_GREEN_DIM,
  ENEMY_POINTS,
  GAME_HEIGHT,
  GAME_WIDTH,
  INITIAL_LIVES,
  PLAYER_BULLET_SPEED,
  PLAYER_FIRE_COOLDOWN,
  PLAYER_SPEED,
  RAPID_FIRE_COOLDOWN,
  RAPID_FIRE_DURATION,
  STAR_COUNT,
  UFO_POINTS,
  getWaveConfig,
  readStoredScores,
  writeStoredScores,
  type EnemyKind,
} from "./game-config"
import {
  playEnemyHitSound,
  playGameOverSound,
  playPlayerHitSound,
  playPowerUpSound,
  playShootSound,
  setSoundMuted,
  stopAllSounds,
} from "./sounds"
import {
  PLAYER_BITMAP,
  POWERUP_BITMAP,
  RAIDER_BITMAP,
  SCOUT_BITMAP,
  SPRITE_COLORS,
  TANK_BITMAP,
  UFO_BITMAP,
  drawBitmap,
} from "./sprites"
import { useGameInput } from "./use-game-input"

export interface SpaceShooterProps {
  onQuit: (finalScore: number) => void
  onAnnounce?: (message: string) => void
}

interface HudState {
  score: number
  highScore: number
  lives: number
  wave: number
  paused: boolean
  gameOver: boolean
  muted: boolean
  rapidFire: boolean
}

interface RectEntity {
  x: number
  y: number
  w: number
  h: number
}

interface EnemyEntity extends RectEntity {
  kind: EnemyKind
}

interface BulletEntity extends RectEntity {
  vy: number
}

interface UfoEntity extends RectEntity {
  vx: number
}

interface ParticleEntity {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  color: string
}

function overlaps(a: RectEntity, b: RectEntity): boolean {
  return (
    Math.abs(a.x - b.x) * 2 < a.w + b.w &&
    Math.abs(a.y - b.y) * 2 < a.h + b.h
  )
}

const ENEMY_BITMAPS: Record<EnemyKind, string[]> = {
  scout: SCOUT_BITMAP,
  raider: RAIDER_BITMAP,
  tank: TANK_BITMAP,
}

export function SpaceShooter({ onQuit, onAnnounce }: SpaceShooterProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const restartRef = useRef<(() => void) | null>(null)
  const mountedRef = useRef(true)

  const prefersReducedMotion = useMediaQuery(
    "(prefers-reduced-motion: reduce)",
    { initializeWithValue: false }
  )
  const isMobile = useMediaQuery("(max-width: 767px)", {
    initializeWithValue: false,
  })

  const [hud, setHud] = useState<HudState>(() => ({
    score: 0,
    highScore: readStoredScores().highScore,
    lives: INITIAL_LIVES,
    wave: 1,
    paused: false,
    gameOver: false,
    muted: true,
    rapidFire: false,
  }))

  const hudRef = useRef(hud)
  hudRef.current = hud

  const onQuitRef = useRef(onQuit)
  onQuitRef.current = onQuit

  const onAnnounceRef = useRef(onAnnounce)
  onAnnounceRef.current = onAnnounce

  const handleQuit = useCallback(() => {
    writeStoredScores(hudRef.current.score)
    stopAllSounds()
    setSoundMuted(true)
    onQuitRef.current(hudRef.current.score)
  }, [])

  const handleTogglePause = useCallback(() => {
    setHud((prev) => {
      if (prev.gameOver) return prev
      const nextPaused = !prev.paused
      onAnnounceRef.current?.(nextPaused ? "game paused" : "game resumed")
      return { ...prev, paused: nextPaused }
    })
  }, [])

  const handleToggleMute = useCallback(() => {
    setHud((prev) => {
      const nextMuted = !prev.muted
      setSoundMuted(nextMuted)
      return { ...prev, muted: nextMuted }
    })
  }, [])

  const handleRetry = useCallback(() => {
    if (hudRef.current.gameOver) {
      restartRef.current?.()
    }
  }, [])

  const {
    stateRef: inputRef,
    setVirtualLeft,
    setVirtualRight,
    setVirtualFire,
    handlePointerUpdate,
    handlePointerEnd,
  } = useGameInput({
    enabled: true,
    onTogglePause: handleTogglePause,
    onToggleMute: handleToggleMute,
    onQuit: handleQuit,
    onRetry: handleRetry,
  })

  useEffect(() => {
    mountedRef.current = true
    setSoundMuted(true)
    containerRef.current?.focus({ preventScroll: true })
    onAnnounceRef.current?.("game started")

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = GAME_WIDTH * dpr
    canvas.height = GAME_HEIGHT * dpr

    let score = 0
    let highScore = readStoredScores().highScore
    let lives = INITIAL_LIVES
    let wave = 1
    let gameOver = false
    let fireCooldown = 0
    let rapidTimer = 0
    let invulnTimer = 0
    let stepTimer = 0
    let enemyDir = 1
    let enemyFireTimer = 0.9
    let ufoTimer = 9
    let bloomTimer = 0
    let bloomColor = CRT_GREEN
    let shakeTimer = 0
    let shakeIntensity = 0

    const player: RectEntity = {
      x: GAME_WIDTH / 2,
      y: GAME_HEIGHT - 22,
      w: 22,
      h: 14,
    }

    let enemies: EnemyEntity[] = []
    let playerBullets: BulletEntity[] = []
    let enemyBullets: BulletEntity[] = []
    let ufos: UfoEntity[] = []
    let powerups: BulletEntity[] = []
    let particles: ParticleEntity[] = []

    const stars = Array.from({ length: STAR_COUNT }, (_, idx) => ({
      x: ((idx * 97) % (GAME_WIDTH - 8)) + 4,
      y: ((idx * 53) % (GAME_HEIGHT - 8)) + 4,
      speed: 14 + (idx % 3) * 10,
      size: idx % 4 === 0 ? 2 : 1,
    }))

    const syncHud = (extra?: Partial<HudState>) => {
      if (!mountedRef.current) return
      setHud((prev) => ({
        ...prev,
        score,
        highScore,
        lives,
        wave,
        gameOver,
        rapidFire: rapidTimer > 0,
        ...extra,
      }))
    }

    const spawnBurst = (x: number, y: number, isAmber = false) => {
      if (!prefersReducedMotion) {
        shakeTimer = 0.14
        shakeIntensity = isAmber ? 5 : 2.5
        bloomTimer = 0.08
        bloomColor = isAmber ? CRT_AMBER : CRT_GREEN
      }
      const color = isAmber ? CRT_AMBER : CRT_GREEN
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI * 2 * i) / 6
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * 55,
          vy: Math.sin(angle) * 55,
          life: 0.24,
          color,
        })
      }
    }

    const spawnWave = (waveNum: number) => {
      enemies = []
      playerBullets = []
      enemyBullets = []
      enemyDir = 1
      stepTimer = 0

      const cfg = getWaveConfig(waveNum, prefersReducedMotion)
      const spacingX = 38
      const spacingY = 26
      const totalWidth = (cfg.cols - 1) * spacingX
      const startX = (GAME_WIDTH - totalWidth) / 2
      const startY = 44

      for (let r = 0; r < cfg.rows; r++) {
        const kind: EnemyKind = r === 0 ? "scout" : r === 1 ? "raider" : "tank"
        for (let c = 0; c < cfg.cols; c++) {
          enemies.push({
            x: startX + c * spacingX,
            y: startY + r * spacingY,
            w: 20,
            h: 16,
            kind,
          })
        }
      }
    }

    const triggerGameOver = () => {
      if (gameOver) return
      gameOver = true
      const saved = writeStoredScores(score)
      highScore = saved.highScore
      playGameOverSound()
      onAnnounceRef.current?.(`game over, score ${score}`)
      syncHud({ paused: false })
    }

    const resetGame = () => {
      score = 0
      highScore = readStoredScores().highScore
      lives = INITIAL_LIVES
      wave = 1
      gameOver = false
      fireCooldown = 0
      rapidTimer = 0
      invulnTimer = 0
      enemyFireTimer = 0.9
      ufoTimer = 9
      bloomTimer = 0
      shakeTimer = 0
      ufos = []
      powerups = []
      particles = []
      player.x = GAME_WIDTH / 2
      spawnWave(wave)
      syncHud({ paused: false })
      onAnnounceRef.current?.("game started")
    }

    restartRef.current = resetGame

    const damagePlayer = () => {
      if (invulnTimer > 0 || gameOver) return
      lives -= 1
      invulnTimer = 1.4
      playPlayerHitSound()
      spawnBurst(player.x, player.y, true)
      if (lives <= 0) {
        lives = 0
        triggerGameOver()
      } else {
        syncHud()
      }
    }

    const stepSimulation = (dt: number) => {
      if (!prefersReducedMotion && !hudRef.current.paused && !gameOver) {
        for (const s of stars) {
          s.y += s.speed * dt
          if (s.y > GAME_HEIGHT) s.y = 0
        }
      }

      if (bloomTimer > 0) bloomTimer = Math.max(0, bloomTimer - dt)
      if (shakeTimer > 0) shakeTimer = Math.max(0, shakeTimer - dt)

      if (hudRef.current.paused || gameOver) return

      particles = particles.filter((p) => {
        p.x += p.vx * dt
        p.y += p.vy * dt
        p.life -= dt
        return p.life > 0
      })

      if (invulnTimer > 0) invulnTimer = Math.max(0, invulnTimer - dt)

      if (rapidTimer > 0) {
        rapidTimer = Math.max(0, rapidTimer - dt)
        if (rapidTimer === 0) syncHud()
      }

      const input = inputRef.current
      if (input.pointerTargetX !== null) {
        const diff = input.pointerTargetX - player.x
        const maxStep = PLAYER_SPEED * 1.4 * dt
        player.x += Math.abs(diff) <= maxStep ? diff : Math.sign(diff) * maxStep
      } else {
        const dir = (input.right ? 1 : 0) - (input.left ? 1 : 0)
        player.x += dir * PLAYER_SPEED * dt
      }
      player.x = Math.max(18, Math.min(GAME_WIDTH - 18, player.x))

      fireCooldown = Math.max(0, fireCooldown - dt)
      if (input.fire && fireCooldown <= 0) {
        fireCooldown =
          rapidTimer > 0 ? RAPID_FIRE_COOLDOWN : PLAYER_FIRE_COOLDOWN
        playerBullets.push({
          x: player.x,
          y: player.y - 12,
          w: 2,
          h: 8,
          vy: -PLAYER_BULLET_SPEED,
        })
        playShootSound()
      }

      playerBullets = playerBullets.filter((b) => {
        b.y += b.vy * dt
        return b.y >= -10
      })

      enemyBullets = enemyBullets.filter((b) => {
        b.y += b.vy * dt
        return b.y <= GAME_HEIGHT + 10
      })

      powerups = powerups.filter((p) => {
        p.y += p.vy * dt
        return p.y <= GAME_HEIGHT + 12
      })

      ufos = ufos.filter((u) => {
        u.x += u.vx * dt
        return u.x >= -30 && u.x <= GAME_WIDTH + 30
      })

      ufoTimer -= dt
      if (ufoTimer <= 0 && ufos.length === 0) {
        ufoTimer = 14 + Math.random() * 8
        const fromLeft = Math.random() < 0.5
        ufos.push({
          x: fromLeft ? -18 : GAME_WIDTH + 18,
          y: 20,
          w: 28,
          h: 14,
          vx: fromLeft ? 95 : -95,
        })
      }

      const cfg = getWaveConfig(wave, prefersReducedMotion)
      stepTimer += dt
      const speedBoost = Math.max(0.55, enemies.length / (cfg.rows * cfg.cols))
      if (stepTimer >= cfg.stepInterval * speedBoost && enemies.length > 0) {
        stepTimer = 0
        const hitEdge = enemies.some((e) => {
          const nextX = e.x + enemyDir * cfg.stepX
          return nextX < 20 || nextX > GAME_WIDTH - 20
        })
        if (hitEdge) {
          enemyDir *= -1
          for (const e of enemies) {
            e.y += cfg.stepY
            if (e.y >= player.y - 14) {
              triggerGameOver()
              break
            }
          }
        } else {
          for (const e of enemies) {
            e.x += enemyDir * cfg.stepX
          }
        }
      }

      enemyFireTimer -= dt
      if (enemyFireTimer <= 0 && enemies.length > 0) {
        enemyFireTimer = cfg.fireCooldown * (0.75 + Math.random() * 0.5)
        const shooter = enemies[Math.floor(Math.random() * enemies.length)]
        enemyBullets.push({
          x: shooter.x,
          y: shooter.y + 10,
          w: 2,
          h: 7,
          vy: cfg.bulletSpeed,
        })
      }

      let hudDirty = false
      const survivingBullets: BulletEntity[] = []
      for (const b of playerBullets) {
        let consumed = false
        for (let i = enemies.length - 1; i >= 0; i--) {
          if (overlaps(b, enemies[i])) {
            const target = enemies[i]
            enemies.splice(i, 1)
            score += ENEMY_POINTS[target.kind] ?? 10
            if (score > highScore) highScore = score
            playEnemyHitSound()
            spawnBurst(target.x, target.y, false)
            consumed = true
            hudDirty = true
            break
          }
        }
        if (!consumed) {
          for (let i = ufos.length - 1; i >= 0; i--) {
            if (overlaps(b, ufos[i])) {
              const target = ufos[i]
              ufos.splice(i, 1)
              score += UFO_POINTS
              if (score > highScore) highScore = score
              playEnemyHitSound()
              spawnBurst(target.x, target.y, true)
              if (Math.random() < 0.65) {
                powerups.push({
                  x: target.x,
                  y: target.y,
                  w: 14,
                  h: 12,
                  vy: 75,
                })
              }
              consumed = true
              hudDirty = true
              break
            }
          }
        }
        if (!consumed) survivingBullets.push(b)
      }
      playerBullets = survivingBullets

      if (enemies.length === 0 && !gameOver) {
        wave += 1
        spawnWave(wave)
        hudDirty = true
      }

      powerups = powerups.filter((p) => {
        if (overlaps(p, player)) {
          rapidTimer = RAPID_FIRE_DURATION
          playPowerUpSound()
          hudDirty = true
          return false
        }
        return true
      })

      enemyBullets = enemyBullets.filter((b) => {
        if (overlaps(b, player)) {
          damagePlayer()
          return false
        }
        return true
      })

      for (let i = enemies.length - 1; i >= 0; i--) {
        if (overlaps(enemies[i], player)) {
          enemies.splice(i, 1)
          damagePlayer()
          break
        }
      }

      if (hudDirty) syncHud()
    }

    const renderScene = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.imageSmoothingEnabled = false
      ctx.fillStyle = CRT_BG_HEX
      ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT)

      if (shakeTimer > 0 && !prefersReducedMotion) {
        const sx = (Math.random() * 2 - 1) * shakeIntensity
        const sy = (Math.random() * 2 - 1) * shakeIntensity
        ctx.translate(sx, sy)
      }

      ctx.globalAlpha = 0.45
      ctx.fillStyle = CRT_GREEN_DIM
      for (const s of stars) {
        ctx.fillRect(Math.round(s.x), Math.round(s.y), s.size, s.size)
      }
      ctx.globalAlpha = 1

      for (const e of enemies) {
        drawBitmap(
          ctx,
          ENEMY_BITMAPS[e.kind],
          e.x,
          e.y,
          SPRITE_COLORS[e.kind]
        )
      }

      for (const u of ufos) {
        drawBitmap(ctx, UFO_BITMAP, u.x, u.y, SPRITE_COLORS.ufo)
      }

      for (const p of powerups) {
        drawBitmap(ctx, POWERUP_BITMAP, p.x, p.y, SPRITE_COLORS.powerup)
      }

      const playerHidden = invulnTimer > 0 && Math.floor(invulnTimer * 14) % 2 === 0
      if (!playerHidden) {
        drawBitmap(ctx, PLAYER_BITMAP, player.x, player.y, SPRITE_COLORS.player)
      }

      ctx.fillStyle = CRT_GREEN
      for (const b of playerBullets) {
        ctx.fillRect(Math.round(b.x - 1), Math.round(b.y - 4), 2, 8)
      }

      ctx.fillStyle = CRT_AMBER
      for (const b of enemyBullets) {
        ctx.fillRect(Math.round(b.x - 1), Math.round(b.y - 3), 2, 7)
      }

      for (const p of particles) {
        ctx.globalAlpha = Math.max(0, p.life / 0.24)
        ctx.fillStyle = p.color
        ctx.fillRect(Math.round(p.x), Math.round(p.y), 2, 2)
      }
      ctx.globalAlpha = 1

      if (bloomTimer > 0) {
        ctx.globalAlpha = 0.14
        ctx.fillStyle = bloomColor
        ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT)
        ctx.globalAlpha = 1
      }
    }

    spawnWave(wave)
    syncHud()

    const FIXED_DT = 1 / 60
    let accumulator = 0
    let lastTime = performance.now()
    let rafId = 0

    const loop = (now: number) => {
      if (!mountedRef.current) return
      const elapsed = Math.min(0.1, (now - lastTime) / 1000)
      lastTime = now
      accumulator += elapsed
      while (accumulator >= FIXED_DT) {
        stepSimulation(FIXED_DT)
        accumulator -= FIXED_DT
      }
      renderScene()
      rafId = window.requestAnimationFrame(loop)
    }

    rafId = window.requestAnimationFrame(loop)

    return () => {
      mountedRef.current = false
      window.cancelAnimationFrame(rafId)
      stopAllSounds()
      setSoundMuted(true)
    }
  }, [inputRef, prefersReducedMotion])

  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.hidden && !hudRef.current.gameOver && !hudRef.current.paused) {
        setHud((prev) => ({ ...prev, paused: true }))
        onAnnounceRef.current?.("game paused")
      }
    }
    document.addEventListener("visibilitychange", onVisibilityChange)

    const el = containerRef.current
    let observer: IntersectionObserver | null = null
    if (el && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0]
          if (
            entry &&
            !entry.isIntersecting &&
            !hudRef.current.gameOver &&
            !hudRef.current.paused
          ) {
            setHud((prev) => ({ ...prev, paused: true }))
            onAnnounceRef.current?.("game paused")
          }
        },
        { threshold: 0.1 }
      )
      observer.observe(el)
    }

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange)
      observer?.disconnect()
    }
  }, [])

  const onCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    handlePointerUpdate(e, GAME_WIDTH)
    setVirtualFire(true)
  }

  const onCanvasPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.buttons === 0 && e.pointerType === "mouse") return
    handlePointerUpdate(e, GAME_WIDTH)
  }

  return (
    <div
      ref={containerRef}
      tabIndex={-1}
      className="crt-panel rounded-xs overflow-hidden text-sm md:text-base focus:outline-none"
    >
      <div className="flex items-center justify-between px-3 py-1 border-b border-primary/50 bg-primary/10 text-primary font-bold text-xs md:text-sm">
        <span>SPACE-SHOOTER.EXE</span>
        <button
          type="button"
          onClick={handleQuit}
          aria-label="Quit space shooter"
          className="px-1.5 hover:bg-primary hover:text-background focus-visible:bg-primary focus-visible:text-background transition-colors cursor-pointer"
        >
          X
        </button>
      </div>

      <div className="px-3 py-1.5 space-y-1.5">
        <div className="text-[11px] md:text-xs text-crt-green-dim truncate">
          {isMobile
            ? "DRAG OR ARROWS TO MOVE • TAP FIRE • X QUIT"
            : "MOVE: ←/→ OR A/D • FIRE: SPACE • P PAUSE • M SOUND • ESC QUIT"}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs md:text-sm tracking-widest uppercase border-y border-primary/30 py-1">
          <div className="flex items-center gap-3 md:gap-4">
            <span>
              SCORE <strong className="text-primary">{hud.score}</strong>
            </span>
            <span>
              HI <strong className="text-primary">{hud.highScore}</strong>
            </span>
            <span>
              WAVE <strong className="text-primary">{hud.wave}</strong>
            </span>
            <span>
              LIVES <strong className="text-primary">{hud.lives}</strong>
            </span>
          </div>
          <div className="flex items-center gap-3">
            {hud.rapidFire && (
              <span className="text-primary font-bold">RAPID</span>
            )}
            <button
              type="button"
              onClick={handleToggleMute}
              className="text-crt-green-dim hover:text-primary cursor-pointer"
            >
              SOUND: {hud.muted ? "OFF" : "ON"}
            </button>
          </div>
        </div>

        <div className="relative w-full aspect-[16/10] max-h-[38vh] mx-auto bg-background border border-primary/40 overflow-hidden">
          <canvas
            ref={canvasRef}
            aria-label="Retro space shooter game. Use left and right arrows or A and D to move, Space to fire, P to pause, M to mute, Escape to quit."
            onPointerDown={onCanvasPointerDown}
            onPointerMove={onCanvasPointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            style={{ imageRendering: "pixelated", touchAction: "none" }}
            className="w-full h-full block"
          />

          {hud.paused && !hud.gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 text-center p-4">
              <div className="text-primary font-bold text-xl md:text-2xl tracking-widest">
                PAUSED
              </div>
              <div className="text-xs md:text-sm text-crt-green-dim mt-1">
                PRESS P TO RESUME / ESC TO QUIT
              </div>
            </div>
          )}

          {hud.gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/85 text-center p-4 space-y-2">
              <div className="text-crt-amber font-bold text-2xl md:text-3xl tracking-widest">
                GAME OVER
              </div>
              <div className="text-primary text-sm md:text-base">
                FINAL SCORE: {hud.score}
              </div>
              <div className="text-xs md:text-sm text-crt-green-dim">
                INSERT COIN? [ENTER] RETRY / [ESC] QUIT
              </div>
              <div className="flex gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleRetry}
                  className="px-3 py-1 border border-primary text-primary hover:bg-primary hover:text-background text-xs cursor-pointer"
                >
                  RETRY
                </button>
                <button
                  type="button"
                  onClick={handleQuit}
                  className="px-3 py-1 border border-crt-amber text-crt-amber hover:bg-crt-amber hover:text-background text-xs cursor-pointer"
                >
                  QUIT
                </button>
              </div>
            </div>
          )}
        </div>

        {isMobile && (
          <div className="flex items-center justify-between gap-2 pt-1 select-none">
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Move left"
                onPointerDown={() => setVirtualLeft(true)}
                onPointerUp={() => setVirtualLeft(false)}
                onPointerLeave={() => setVirtualLeft(false)}
                onPointerCancel={() => setVirtualLeft(false)}
                className="px-4 py-2 border border-primary/70 rounded-xs text-primary bg-background active:bg-primary active:text-background text-sm font-bold"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Move right"
                onPointerDown={() => setVirtualRight(true)}
                onPointerUp={() => setVirtualRight(false)}
                onPointerLeave={() => setVirtualRight(false)}
                onPointerCancel={() => setVirtualRight(false)}
                className="px-4 py-2 border border-primary/70 rounded-xs text-primary bg-background active:bg-primary active:text-background text-sm font-bold"
              >
                →
              </button>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Fire laser"
                onPointerDown={() => setVirtualFire(true)}
                onPointerUp={() => setVirtualFire(false)}
                onPointerLeave={() => setVirtualFire(false)}
                onPointerCancel={() => setVirtualFire(false)}
                className="px-4 py-2 border border-primary rounded-xs text-primary bg-primary/15 active:bg-primary active:text-background text-xs font-bold"
              >
                FIRE
              </button>
              <button
                type="button"
                onClick={handleQuit}
                className="px-3 py-2 border border-crt-amber/80 rounded-xs text-crt-amber active:bg-crt-amber active:text-background text-xs font-bold"
              >
                QUIT
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="px-3 py-1 border-t border-primary/30 text-[11px] md:text-xs text-crt-green-dim">
        SPACE FIRE / P PAUSE / ESC QUIT
      </div>
    </div>
  )
}
