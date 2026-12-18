/**
 * Hero "command wall": six agent sessions on one wall, the way Command View shows them. Four are running, two are
 * waiting for an answer. Choosing an option on a waiting tile answers it in place; the tile goes back to running and the
 * "need you" count drops. That is the whole claim of the product in one gesture: dispatch many, answer only what needs you.
 *
 * Everything is authored demo data (project, file and tool names are made up, labelled "illustrative"). First paint is the
 * complete wall, so it reads with no script; the only client state is which waiting tiles were answered. Motion is CSS
 * only (a sweep on running tiles, a pulse on the status dot) and stops under `prefers-reduced-motion`.
 */
import { useId, useState, type CSSProperties } from 'react'
import styles from './CommandWall.module.css'
import type { HomepageCommandWallCopy } from '@/lib/homepage-runtime-copy'

interface CommandWallProps {
  copy: HomepageCommandWallCopy
}

type TileKey = keyof HomepageCommandWallCopy['tiles']

type TileDef =
  | { key: TileKey; kind: 'run'; project: string; tool: string; period: number; offset: number }
  | { key: TileKey; kind: 'ask'; project: string; tool: string; period: number; offset: number }

// Project and tool names are product-style identifiers, not localized copy. Waiting tiles come first, as in Command View.
const TILES: TileDef[] = [
  { key: 'rounding', kind: 'ask', project: 'billing-api', tool: 'Read src/invoice/total.ts', period: 7, offset: 0 },
  { key: 'theme', kind: 'ask', project: 'orbit-mobile', tool: 'Read app/settings/theme.ts', period: 9, offset: 2 },
  { key: 'sync', kind: 'run', project: 'orbit-notes', tool: 'Edit src/sync/merge.ts', period: 6.5, offset: 1 },
  { key: 'search', kind: 'run', project: 'orbit-notes', tool: 'Write db/migrations/0042_notes_fts.sql', period: 8, offset: 3.5 },
  { key: 'webhook', kind: 'run', project: 'billing-api', tool: 'Bash pnpm run test -- webhooks', period: 7.5, offset: 5 },
  { key: 'docs', kind: 'run', project: 'orbit-docs', tool: 'Edit docs/install/macos.md', period: 9.5, offset: 0.5 },
]

function format(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, name: string) => (name in values ? String(values[name]) : match))
}

export default function CommandWall({ copy }: CommandWallProps) {
  const titleId = useId()
  const [answers, setAnswers] = useState<Partial<Record<TileKey, number>>>({})

  const askTiles = TILES.filter((tile) => tile.kind === 'ask')
  const waiting = askTiles.filter((tile) => answers[tile.key] === undefined).length
  const running = TILES.length - waiting
  const allAnswered = waiting === 0

  return (
    <section className={styles.wall} aria-labelledby={titleId} data-command-wall>
      <header className={styles.header}>
        <div className={styles.headerText}>
          <h2 id={titleId} className={styles.title}>
            {copy.title}
          </h2>
          <p className={styles.description}>{copy.description}</p>
        </div>
        <div className={styles.counters}>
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

      <ul className={styles.tiles} aria-label={copy.diagramLabel}>
        {TILES.map((tile) => {
          const text = copy.tiles[tile.key]
          const answeredIndex = answers[tile.key]
          const isWaiting = tile.kind === 'ask' && answeredIndex === undefined
          const options = 'options' in text ? text.options : []
          const timeline = { '--period': `${tile.period}s`, '--offset': `${-tile.offset}s` } as CSSProperties
          const line =
            tile.kind === 'ask' && answeredIndex !== undefined
              ? format(copy.answered, { answer: options[answeredIndex] ?? '' })
              : tile.kind === 'ask'
                ? ''
                : 'line' in text
                  ? text.line
                  : ''

          return (
            <li key={tile.key} className={styles.tile} data-state={isWaiting ? 'ask' : 'run'} data-tile={tile.key} style={timeline}>
              <div className={styles.tileTop}>
                <span className={styles.project}>{tile.project}</span>
                <span className={styles.status} data-state={isWaiting ? 'ask' : 'run'}>
                  <span className={styles.statusDot} aria-hidden="true" />
                  {isWaiting ? copy.status.needsYou : copy.status.running}
                </span>
              </div>
              <h3 className={styles.tileTitle}>{text.title}</h3>

              {isWaiting ? (
                <div className={styles.question}>
                  <p className={styles.questionText}>{'question' in text ? text.question : ''}</p>
                  <div className={styles.options} role="group" aria-label={'question' in text ? text.question : undefined}>
                    {options.map((option, index) => (
                      <button
                        key={option}
                        type="button"
                        className={styles.option}
                        onClick={() => setAnswers((current) => ({ ...current, [tile.key]: index }))}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className={styles.output}>
                  <p className={styles.outputLine}>{line}</p>
                  <p className={styles.tool}>
                    <span aria-hidden="true">▸</span> {tile.tool}
                  </p>
                  <span className={styles.sweep} aria-hidden="true" />
                </div>
              )}
            </li>
          )
        })}
      </ul>

      <footer className={styles.footer}>
        <p className={styles.note}>{copy.illustrative}</p>
        <p className={styles.live} role="status" aria-live="polite">
          {allAnswered ? copy.allClear : ''}
        </p>
        {Object.keys(answers).length > 0 && (
          <button type="button" className={styles.replay} onClick={() => setAnswers({})}>
            {copy.replay}
          </button>
        )}
      </footer>
    </section>
  )
}
