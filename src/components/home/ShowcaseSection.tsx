import { useCallback, useMemo, useRef, useState } from 'react'
import type { HomepageShowcaseCopy } from '@/lib/homepage-section-copy'
import ShowcaseLightbox from './ShowcaseLightbox'
import { ExpandIcon, Shot, type ScreenshotId, type ScreenshotItem, type ShowcaseImageSources } from './ShowcaseParts'
import styles from './ShowcaseSection.module.css'

/** The reel is one column of captures next to their captions: ~2/3 of the 75rem container on wide screens, the full width below. */
const REEL_SIZES = '(min-width: 64rem) 800px, 100vw'

interface Props {
  copy: HomepageShowcaseCopy
  images: Record<ScreenshotId, ShowcaseImageSources>
}

export default function ShowcaseSection({ copy, images }: Props) {
  // `opened` is the capture the lightbox shows; null while it is closed.
  const [opened, setOpened] = useState<number | null>(null)
  const shotRefs = useRef<Array<HTMLButtonElement | null>>([])
  const lastOpenedRef = useRef(0)

  const screenshots: ScreenshotItem[] = useMemo(
    () =>
      copy.screenshots.map((screenshot) => ({
        ...screenshot,
        sources: images[screenshot.id],
      })),
    [copy.screenshots, images],
  )

  // While the lightbox steps through captures, keep the matching entry in view behind it so the close animation lands on screen.
  const navigate = useCallback((index: number) => {
    lastOpenedRef.current = index
    setOpened(index)
    shotRefs.current[index]?.scrollIntoView({ block: 'center', behavior: 'auto' })
  }, [])

  const open = (index: number) => {
    lastOpenedRef.current = index
    setOpened(index)
  }

  const close = useCallback(() => {
    const trigger = shotRefs.current[lastOpenedRef.current]
    setOpened(null)
    // Return focus to the capture that was last open (the dialog restores it to the one that opened it, which may be another entry).
    window.requestAnimationFrame(() => trigger?.focus({ preventScroll: true }))
  }, [])

  if (screenshots.length === 0) {
    return null
  }

  return (
    <section className={styles.showcaseSection}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{copy.title}</h2>
          <p className={styles.sectionDescription}>{copy.description}</p>
        </div>

        <ol className={styles.reel}>
          {screenshots.map((screenshot, index) => (
            <li key={screenshot.id} className={styles.entry}>
              <article className={styles.entryBody} aria-labelledby={`homepage-showcase-title-${screenshot.id}`}>
                <div className={styles.caption}>
                  <h3 id={`homepage-showcase-title-${screenshot.id}`} className={styles.captionTitle}>
                    {screenshot.title}
                  </h3>
                  <p className={styles.captionText}>{screenshot.description}</p>
                </div>

                <button
                  type="button"
                  ref={(node) => {
                    shotRefs.current[index] = node
                  }}
                  className={styles.shot}
                  onClick={() => open(index)}
                  aria-label={`${copy.controls.openFullscreen}${screenshot.title}`}
                  aria-haspopup="dialog"
                >
                  <span className={styles.shotImage}>
                    <Shot
                      sources={screenshot.sources}
                      sizes={REEL_SIZES}
                      alt={screenshot.alt}
                      fallbackLabel={copy.controls.imageUnavailable}
                      width={screenshot.sources.width}
                      height={screenshot.sources.height}
                      loading={index === 0 ? 'eager' : 'lazy'}
                    />
                  </span>
                  <span className={styles.enlarge} aria-hidden="true">
                    <ExpandIcon />
                    <span className={styles.enlargeText}>{copy.controls.openFullscreenHint}</span>
                  </span>
                </button>
              </article>
            </li>
          ))}
        </ol>
      </div>

      {opened !== null ? <ShowcaseLightbox screenshots={screenshots} index={opened} copy={copy} getOrigin={() => shotRefs.current[lastOpenedRef.current]} onNavigate={navigate} onClose={close} /> : null}
    </section>
  )
}
