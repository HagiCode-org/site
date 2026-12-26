import type { CSSProperties } from 'react'
import styles from './HeroInfographic.module.css'
import { SUPPORTED_AGENT_CLIS } from '@/lib/supported-agent-clis'
import type { HomepageHeroCopy } from '@/lib/homepage-runtime-copy'

/**
 * The hero pitch as live HTML + SVG (was a per-locale AVIF). Composition "Diagonal drive": one proposal rail steps
 * from understand to keep, node 3 fans out into parallel Agent CLI lanes, and the archive loops back to the next
 * proposal. Text is real text (i18n, selectable, readable by crawlers and screen readers).
 *
 * From 1080px up the canvas keeps its 1200 x 692 design grid and scales with its container (every length is a
 * multiple of --u = container width / 1200). Below that the stations stack as cards and the rail drawing is dropped.
 */
interface HeroInfographicProps {
  copy: HomepageHeroCopy['infographic']
}

/** Lane colours in chart-slot order; the five CLIs that get a lane on the rail. */
const LANES = [
  { key: 'claude', color: 'var(--site-infographic-claude)' },
  { key: 'codex', color: 'var(--site-infographic-codex)' },
  { key: 'copilot', color: 'var(--site-infographic-copilot)' },
  { key: 'opencode', color: 'var(--site-infographic-opencode)' },
  { key: 'hermes', color: 'var(--site-infographic-hermes)' },
] as const

/** Station accent colours, one per node. */
const STATION_COLORS = ['var(--site-infographic-claude)', 'var(--site-infographic-opencode)', 'var(--site-infographic-copilot)', 'var(--site-infographic-codex)'] as const

/** Product names that tag each station (brand names, not translated); station 1 also carries the localized "Sessions". */
const STATION_TAGS = [['sessions', 'Vault'], ['MonoSpecs'], ['Skills'], ['Super Commit']] as const

const cliName = (key: string) => SUPPORTED_AGENT_CLIS.find((cli) => cli.key === key)?.name ?? key
const laneColor = (key: string) => LANES.find((lane) => lane.key === key)?.color

export default function HeroInfographic({ copy }: HeroInfographicProps) {
  return (
    <section className={styles.frame} aria-label={copy.alt} data-hero-infographic>
      <div className={styles.canvas}>
        <div className={`${styles.aurora} ${styles.auroraA}`} aria-hidden="true" />
        <div className={`${styles.aurora} ${styles.auroraB}`} aria-hidden="true" />
        <div className={`${styles.aurora} ${styles.auroraC}`} aria-hidden="true" />
        <div className={styles.lattice} aria-hidden="true" />

        <svg className={styles.rail} viewBox="0 0 1200 692" aria-hidden="true" focusable="false">
          <defs>
            <marker id="hero-loop-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
              <path d="M1 1 9 5 1 9z" className={styles.loopArrow} />
            </marker>
          </defs>
          {/* stems from the stations down to their nodes */}
          <g className={styles.stems} strokeWidth="2" fill="none" strokeLinecap="round">
            <path d="M171 226V315" style={{ stroke: 'var(--site-infographic-claude)' }} className={styles.glow1} />
            <path d="M457 234V315" style={{ stroke: 'var(--site-infographic-opencode)' }} className={styles.glow2} />
            <path d="M743 242V312" style={{ stroke: 'var(--site-infographic-copilot)' }} className={styles.glow3} />
            <path d="M1029 250V315" style={{ stroke: 'var(--site-infographic-codex)' }} className={styles.glow4} />
          </g>
          {/* loop-back: the archive feeds the next proposal */}
          <path
            className={styles.loop}
            d="M1029 349C1029 482 457 482 457 353"
            fill="none"
            strokeWidth="2"
            strokeDasharray="3 7"
            strokeLinecap="round"
            markerEnd="url(#hero-loop-arrow)"
          />
          <g strokeWidth="3" fill="none" strokeLinecap="round">
            <path d="M40 332H156" className={styles.railStart} />
            <path d="M186 332H442" style={{ stroke: 'var(--site-infographic-claude)' }} className={styles.glow1} />
            <path d="M472 332H728" style={{ stroke: 'var(--site-infographic-opencode)' }} className={styles.glow2} />
            <path d="M985 332H1014" style={{ stroke: 'var(--site-infographic-copilot)' }} className={styles.glow3} />
            <path d="M1044 332H1160" style={{ stroke: 'var(--site-infographic-codex)' }} className={styles.glow4} />
          </g>
          {/* node 3 fans out into the parallel Agent CLI lanes */}
          <g className={styles.fan} strokeWidth="4" fill="none" strokeLinecap="round">
            <path d="M761 332C790 332 780 276 800 276H932C952 276 942 332 985 332" style={{ stroke: 'var(--site-infographic-claude)' }} />
            <path d="M761 332C790 332 780 304 800 304H932C952 304 942 332 985 332" style={{ stroke: 'var(--site-infographic-codex)' }} />
            <path d="M761 332H985" style={{ stroke: 'var(--site-infographic-copilot)' }} />
            <path d="M761 332C790 332 780 360 800 360H932C952 360 942 332 985 332" style={{ stroke: 'var(--site-infographic-opencode)' }} />
            <path d="M761 332C790 332 780 388 800 388H932C952 388 942 332 985 332" style={{ stroke: 'var(--site-infographic-hermes)' }} />
          </g>
          <g className={styles.nodes} strokeWidth="3">
            <circle cx="171" cy="332" r="16" style={{ stroke: 'var(--site-infographic-claude)' }} className={styles.glow1} />
            <circle cx="457" cy="332" r="16" style={{ stroke: 'var(--site-infographic-opencode)' }} className={styles.glow2} />
            <circle cx="743" cy="332" r="19" style={{ stroke: 'var(--site-infographic-copilot)' }} className={styles.glowHero} />
            <circle cx="1029" cy="332" r="16" style={{ stroke: 'var(--site-infographic-codex)' }} className={styles.glow4} />
          </g>
          <g className={styles.nodeNum}>
            <text x="171" y="332">1</text>
            <text x="457" y="332">2</text>
            <text x="743" y="332">3</text>
            <text x="1029" y="332">4</text>
          </g>
        </svg>

        {/* lane labels sit on the five lanes; the full list below carries the same names for assistive tech */}
        <div className={styles.lanes} aria-hidden="true">
          {LANES.map((lane, index) => (
            <span key={lane.key} className={styles.lanePill} style={{ '--c': lane.color, '--n': index } as CSSProperties}>
              {cliName(lane.key)}
            </span>
          ))}
        </div>

        <ol className={styles.stations}>
          {copy.stages.map((stage, index) => (
            <li key={stage.key} className={styles.station} style={{ '--i': index, '--c': STATION_COLORS[index] } as CSSProperties}>
              <span className={styles.kicker}>{String(index + 1).padStart(2, '0')}</span>
              <h2 className={styles.stationTitle}>{stage.title}</h2>
              <p className={styles.stationCaption}>{stage.caption}</p>
              <ul className={styles.tags}>
                {STATION_TAGS[index].map((tag) => (
                  <li key={tag} className={styles.tag}>
                    {tag === 'sessions' ? copy.sessions : tag}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className={styles.agents}>
          <h2 className={styles.agentsLabel}>{copy.agentsLabel}</h2>
          <ul className={styles.chips}>
            {SUPPORTED_AGENT_CLIS.map((cli) => (
              <li key={cli.key} className={styles.chip}>
                <span className={styles.dot} style={{ background: laneColor(cli.key) }} aria-hidden="true" />
                {cli.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
