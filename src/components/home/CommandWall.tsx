/**
 * Hero "command wall": six agent sessions on one wall, drawn as a small looping figure instead of a block of copy.
 *
 * It is a demo, not something to read, so there is no prose on it. Each tile is a session: a running one types lines and
 * carries a sweep; one that needs a decision shows a question and two answers. The loop hands decisions out and takes them
 * back one by one (a waiting tile gets answered, flips to running, another one asks), which is the whole claim of the
 * product in motion: dispatch many, answer only what needs you.
 *
 * First paint is frame 0 (two waiting, four running) and reads with no script. After hydration a single timer advances
 * the frame; it pauses while the figure is off screen or the tab is hidden, and never starts under
 * `prefers-reduced-motion`. State is always named in words in the header counters, never by colour alone.
 */
import { useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import styles from './CommandWall.module.css'
import type { HomepageCommandWallCopy } from '@/lib/homepage-runtime-copy'

interface CommandWallProps {
  copy: HomepageCommandWallCopy
}

type TileKey = keyof HomepageCommandWallCopy['tiles']
/** run: working; ask: waiting for an answer; pick: an answer is being given, one beat before the tile flips to run. */
type TileState = 'run' | 'ask' | 'pick'

// Tile order is the on-screen order (3 x 2). Widths are the placeholder-bar proportions that give each tile its own rhythm.
const TILES: Array<{ key: TileKey; title: number; bars: [number, number, number]; pick: 0 | 1 }> = [
  { key: 'rounding', title: 78, bars: [140, 100, 120], pick: 0 },
  { key: 'theme', title: 96, bars: [124, 142, 92], pick: 1 },
  { key: 'sync', title: 66, bars: [144, 88, 118], pick: 0 },
  { key: 'search', title: 88, bars: [110, 140, 96], pick: 0 },
  { key: 'webhook', title: 72, bars: [136, 112, 128], pick: 1 },
  { key: 'docs', title: 84, bars: [118, 96, 140], pick: 0 },
]

// One letter per tile: R running, A asking, P answer being picked. Frame 0 is the server-rendered state.
const FRAMES = [
  'AARRRR',
  'AARRRR',
  'PARRRR',
  'RARRRR',
  'RARRRR',
  'RPRRRR',
  'RRRRRR',
  'RRRRRR',
  'RRRARR',
  'RRRAAR',
  'RRRPAR',
  'RRRRAR',
  'RRRRPR',
  'RRRRRR',
  'RRRRRR',
  'RRARRR',
].map((frame) => [...frame].map((letter): TileState => (letter === 'A' ? 'ask' : letter === 'P' ? 'pick' : 'run')))

const TICK_MS = 1150

const TILE_W = 184
const TILE_H = 130
const GAP = 16
const PAD = 8
const VIEW_W = PAD * 2 + TILE_W * 3 + GAP * 2
const VIEW_H = PAD * 2 + TILE_H * 2 + GAP

export default function CommandWall({ copy }: CommandWallProps) {
  const titleId = useId()
  const gradientId = `wall-sweep-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const figureRef = useRef<HTMLElement>(null)
  const [frame, setFrame] = useState(0)

  useEffect(() => {
    const figure = figureRef.current
    if (!figure || typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let onScreen = true
    let timer: ReturnType<typeof setInterval> | undefined

    const stop = () => {
      if (timer !== undefined) clearInterval(timer)
      timer = undefined
    }
    const sync = () => {
      if (onScreen && !document.hidden) {
        timer ??= setInterval(() => setFrame((current) => (current + 1) % FRAMES.length), TICK_MS)
      } else {
        stop()
      }
    }

    const observer = typeof IntersectionObserver === 'undefined'
      ? undefined
      : new IntersectionObserver(([entry]) => {
          onScreen = entry?.isIntersecting ?? true
          sync()
        })
    observer?.observe(figure)
    document.addEventListener('visibilitychange', sync)
    sync()

    return () => {
      stop()
      observer?.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  const states = FRAMES[frame] ?? FRAMES[0]!
  const waiting = states.filter((state) => state !== 'run').length
  const running = TILES.length - waiting

  return (
    <section className={styles.wall} aria-labelledby={titleId} data-command-wall>
      <header className={styles.header}>
        <h2 id={titleId} className={styles.title}>
          {copy.title}
        </h2>
        <div className={styles.counters} aria-hidden="true">
          <span className={`${styles.counter} ${styles.counterAsk}`} data-count="ask">
            <span className={styles.counterNumber}>{waiting}</span>
            <span>{copy.status.needsYou}</span>
          </span>
          <span className={`${styles.counter} ${styles.counterRun}`} data-count="run">
            <span className={styles.counterNumber}>{running}</span>
            <span>{copy.status.running}</span>
          </span>
        </div>
      </header>

      <figure ref={figureRef} className={styles.figure} role="img" aria-label={`${copy.title}: ${copy.status.running} / ${copy.status.needsYou}`}>
        <svg className={styles.svg} viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} focusable="false" aria-hidden="true">
          <defs>
            <linearGradient id={gradientId} x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" style={{ stopColor: 'var(--wall-run)', stopOpacity: 0 }} />
              <stop offset="0.6" style={{ stopColor: 'var(--wall-run)' }} />
              <stop offset="1" style={{ stopColor: 'var(--wall-run-b)' }} />
            </linearGradient>
          </defs>

          {TILES.map((tile, index) => {
            const state = states[index] ?? 'run'
            const x = PAD + (index % 3) * (TILE_W + GAP)
            const y = PAD + Math.floor(index / 3) * (TILE_H + GAP)
            const style = { '--i': index, '--d': `${-(((index * 7) % 33) / 10)}s` } as CSSProperties

            return (
              <g key={tile.key} className={styles.tile} data-tile={tile.key} data-state={state} transform={`translate(${x} ${y})`}>
                <g className={styles.tileMotion} style={style}>
                  <rect className={styles.frame} x="0.75" y="0.75" width={TILE_W - 1.5} height={TILE_H - 1.5} rx="12" />

                  {/* Header row: status dot, a title and a project chip, all placeholder bars. */}
                  <circle className={styles.pulse} cx="20" cy="22" r="5.5" />
                  <circle className={styles.dot} cx="20" cy="22" r="5.5" />
                  <rect className={styles.ghost} x="34" y="18" width={tile.title} height="8" rx="4" />
                  <rect className={styles.ghostFaint} x={TILE_W - 42} y="18" width="26" height="8" rx="4" />

                  {/* Running: three lines being typed, and a sweep underneath. */}
                  <g className={styles.runLayer}>
                    {tile.bars.map((width, barIndex) => (
                      <rect key={barIndex} className={styles.bar} style={{ '--b': barIndex } as CSSProperties} x="16" y={50 + barIndex * 20} width={width} height="8" rx="4" />
                    ))}
                    <rect className={styles.track} x="16" y="112" width="152" height="3" rx="1.5" />
                    <rect className={styles.runner} x="16" y="112" width="44" height="3" rx="1.5" fill={`url(#${gradientId})`} />
                  </g>

                  {/* Waiting: a question and two answers. */}
                  <g className={styles.askLayer}>
                    <circle className={styles.bubble} cx="36" cy="72" r="17" />
                    <path className={styles.mark} d="M30.8 66.6a5.4 5.4 0 1 1 8.1 4.7c-1.8 1-2.8 2-2.8 3.9" />
                    <circle className={styles.markDot} cx="36.1" cy="81" r="1.5" />
                    {[0, 1].map((option) => (
                      <g key={option} className={styles.option} data-picked={option === tile.pick}>
                        <rect className={styles.optionRipple} x="66" y={50 + option * 28} width="102" height="22" rx="11" />
                        <rect className={styles.optionPill} x="66" y={50 + option * 28} width="102" height="22" rx="11" />
                        <rect className={styles.optionLabel} x="80" y={58.5 + option * 28} width={option === 0 ? 54 : 68} height="5" rx="2.5" />
                      </g>
                    ))}
                  </g>
                </g>
              </g>
            )
          })}
        </svg>
      </figure>
    </section>
  )
}
