import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { gaEventAttributes, type GaCategory } from '@hagicode/hagilight-core/analytics-events'
import { installQqGroup, renderQqGroup } from '@hagicode/hagilight-core/qq-group'
import '@hagicode/hagilight-core/qq-group.css'
import styles from './HeroSection.module.css'
import { getLinkWithLocale } from '@/lib/shared/links'
import { getBundledWindowsStoreLink, loadWindowsStoreLink } from '@/lib/shared/windows-store-link'
import MicrosoftStoreBadge from '@/components/common/MicrosoftStoreBadge'
import HeroInfographic from './HeroInfographic'
import CommandWall from './CommandWall'
import ProductOverviewVideoSection from './ProductOverviewVideoSection'
import type { FeaturedVideosByProvider } from './video-showcase-model'
import type { HomepageHeroCopy, HomepageCommandWallCopy } from '@/lib/homepage-runtime-copy'

interface HeroSectionProps {
  desktopVersion?: unknown
  desktopPlatforms?: unknown[]
  desktopVersionError?: unknown
  desktopChannels?: unknown
  [key: string]: unknown
  locale: string
  copy: HomepageHeroCopy
  wallCopy: HomepageCommandWallCopy
  productOverviewVideo?: {
    copy: {
      title: string
    }
    featuredVideos: FeaturedVideosByProvider
  }
}

interface IconProps {
  className?: string
}

function DownloadIcon({ className = '' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M12 3.75V14.25M12 14.25L7.5 9.75M12 14.25L16.5 9.75M4.5 16.5V18.375C4.5 19.4105 5.33947 20.25 6.375 20.25H17.625C18.6605 20.25 19.5 19.4105 19.5 18.375V16.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function PlayIcon({ className = '' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10 8.5L15.5 12L10 15.5V8.5Z" fill="currentColor" />
    </svg>
  )
}

function ArrowIcon({ className = '' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const HERO_GA_LOCATION = 'home_hero'
// The browser demos of the app (repos/web) and of Desktop (repos/hagicode-desktop): made-up data, nothing to install.
const WEB_DEMO_URL = 'https://web-demo.hagicode.com'
const DESKTOP_DEMO_URL = 'https://desktop-demo.hagicode.com'

function heroGaAttributes(category: GaCategory, label: string, url?: string) {
  return gaEventAttributes({ category, label, location: HERO_GA_LOCATION, url })
}

export default function HeroSection({
  desktopVersion = null,
  desktopPlatforms = [],
  desktopVersionError = null,
  desktopChannels,
  locale,
  copy,
  wallCopy,
  productOverviewVideo,
}: HeroSectionProps) {
  const [windowsStoreLink, setWindowsStoreLink] = useState(() => getBundledWindowsStoreLink())
  const [windowsStoreBadgeSize, setWindowsStoreBadgeSize] = useState<'small' | 'large'>('large')
  const titleRunRef = useRef<HTMLSpanElement>(null)

  useEffect(() => installQqGroup(), [])
  const desktopUrl = getLinkWithLocale('desktop', locale)
  const docsUrl = getLinkWithLocale('productOverview', locale)
  const primaryButtonHint = 'Windows · macOS · Linux'
  const windowsStoreAriaLabel = copy.windowsStoreAriaLabel
  const ctaGroupLabel = copy.ctaGroupLabel
  const showWindowsStoreButton = Boolean(windowsStoreLink.href)

  // The large badge is a fixed 381px wide; phones only have room for the small one.
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') {
      return
    }

    const query = window.matchMedia('(max-width: 479px)')
    const syncBadgeSize = () => setWindowsStoreBadgeSize(query.matches ? 'small' : 'large')

    syncBadgeSize()
    query.addEventListener('change', syncBadgeSize)

    return () => query.removeEventListener('change', syncBadgeSize)
  }, [])

  // Hovering the wordmark re-runs the sweep once it is idle. The two replay names alternate so the
  // CSS animation restarts; reduced-motion and touch visitors never trigger it.
  useEffect(() => {
    const titleRun = titleRunRef.current
    if (!titleRun || typeof window.matchMedia !== 'function') {
      return
    }

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let flip = false

    const replay = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || !finePointer.matches || reducedMotion.matches) {
        return
      }
      if (titleRun.getAnimations().some((animation) => animation.playState === 'running')) {
        return
      }
      flip = !flip
      titleRun.dataset.run = flip ? 'replay-a' : 'replay-b'
    }

    titleRun.addEventListener('pointerenter', replay)
    return () => titleRun.removeEventListener('pointerenter', replay)
  }, [])

  useEffect(() => {
    let mounted = true

    void loadWindowsStoreLink().then((nextLink) => {
      if (mounted) {
        setWindowsStoreLink(nextLink)
      }
    })

    return () => {
      mounted = false
    }
  }, [])

  return (
    <section className={styles.heroSection}>
      <div className={styles.bgAurora} aria-hidden="true" />
      <div className={styles.bgGrid} aria-hidden="true" />
      <div className={styles.bgPulse} aria-hidden="true" />

      <div className={styles.heroShell}>
        <div className={styles.heroMain}>
          <div className={styles.heroIntro}>
            <div className={styles.copyColumn}>
              <h1 className={styles.heroTitle}>
                {/* One run of the proposal workflow: outline (proposed) -> solid (executed) -> lit rail (archived). */}
                <span ref={titleRunRef} className={styles.titleRun} data-run="intro">
                  {/* The outline layer is drawn from data-text so the h1's text stays "HagiCode". */}
                  <span className={styles.titleGhost} aria-hidden="true">
                    <span data-text="Hagi" />
                    <span data-text="code" />
                  </span>
                  <span className={styles.titleSolid}>
                    <span className={styles.titleWord}>Hagi</span>
                    <span className={styles.titleAccent}>code</span>
                  </span>
                  <span className={styles.titleBeam} aria-hidden="true" />
                  <span className={styles.titleRail} aria-hidden="true">
                    <i style={{ '--at': 0 } as CSSProperties} />
                    <i style={{ '--at': 0.5 } as CSSProperties} />
                    <i style={{ '--at': 1 } as CSSProperties} />
                  </span>
                </span>
              </h1>

              {/* The pitch in words, visible at every width: the wall below proves it, the flow strip after it
                  spells out the four steps. */}
              <div className={styles.copyText}>
                <p className={styles.heroHeadline}>{copy.headline}</p>
                <p className={styles.heroDescription}>{copy.subheadline}</p>
              </div>
            </div>

            <div className={styles.heroActions} role="group" aria-label={ctaGroupLabel}>
              {/* Try it in the browser first: above the dock, so it stays on the first screen under the Store badge. */}
              <div className={styles.demoRow}>
                <a href={WEB_DEMO_URL} target="_blank" rel="noopener noreferrer" className={styles.demoPrimary} {...heroGaAttributes('navigation', 'webDemo', WEB_DEMO_URL)}>
                  <PlayIcon className={styles.buttonIcon} />
                  <span className={styles.buttonTextStack}>
                    <span className={styles.demoPrimaryLabel}>{copy.buttons.webDemo}</span>
                    <span className={styles.demoPrimaryMeta}>{copy.demoNote}</span>
                  </span>
                  <ArrowIcon className={styles.buttonArrow} />
                </a>
                <a href={DESKTOP_DEMO_URL} target="_blank" rel="noopener noreferrer" className={styles.docsLink} {...heroGaAttributes('navigation', 'desktopDemo', DESKTOP_DEMO_URL)}>
                  <span>{copy.buttons.desktopDemo}</span>
                  <ArrowIcon className={styles.docsLinkArrow} />
                </a>
              </div>

              {/* One dock for every way in. Once the wordmark run is archived, a beam crosses the dock's rail
                  and arms the primary segment: the same proposal -> execution -> archive vocabulary. */}
              <div className={`${styles.launchDock} ${showWindowsStoreButton ? '' : styles.launchDockSolo}`}>
                <span className={styles.dockRail} aria-hidden="true">
                  <i className={styles.dockBeam} />
                </span>

                {showWindowsStoreButton && (
                  <div className={styles.storeCta}>
                    <MicrosoftStoreBadge
                      href={windowsStoreLink.href}
                      locale={locale}
                      size={windowsStoreBadgeSize}
                      aria-label={windowsStoreAriaLabel}
                      className={`${styles.windowsStoreBadgeButton} ${styles.windowsStoreBadgePrimary}`}
                      badgeClassName={styles.windowsStoreBadgeElement}
                      badgeAttributes={{
                        'data-windows-store-entry': 'site-home-hero',
                        ...heroGaAttributes('store', 'microsoftStore', windowsStoreLink.href),
                      }}
                    />
                    <p className={styles.storeCtaCaption}>
                      <span className={styles.storeCtaTag}>{copy.storeRecommended}</span>
                      <span className={styles.storeCtaNote}>{copy.storeNote}</span>
                    </p>
                  </div>
                )}

                <div className={styles.dockMain}>
                  <a href={desktopUrl} className={styles.buttonPrimary} {...heroGaAttributes('navigation', 'openDesktopPage')}>
                    <DownloadIcon className={styles.buttonIcon} />
                    <span className={styles.buttonTextStack}>
                      <span className={styles.buttonPrimaryLabel}>{copy.buttons.desktopApp}</span>
                      <span className={styles.buttonPrimaryMeta}>{primaryButtonHint}</span>
                    </span>
                    <ArrowIcon className={styles.buttonArrow} />
                  </a>

                  <a className={styles.docsLink} href={docsUrl} {...heroGaAttributes('navigation', 'productDocs')}>
                    <span>{copy.buttons.learnMore}</span>
                    <ArrowIcon className={styles.docsLinkArrow} />
                  </a>
                </div>
              </div>

              <p className={styles.installHint}>{copy.installHint}</p>
              <div className={styles.community} dangerouslySetInnerHTML={{ __html: renderQqGroup({ locale }) }} />
            </div>
          </div>

          <div className={styles.heroStage}>
            <div className={styles.posterFrame}>
              <CommandWall copy={wallCopy} />

              {productOverviewVideo && (
                <div className={styles.videoSlot}>
                  <ProductOverviewVideoSection locale={locale} copy={productOverviewVideo.copy} featuredVideos={productOverviewVideo.featuredVideos} placement="hero" />
                </div>
              )}
            </div>
          </div>

        </div>

        <div className={styles.infographic}>
          <HeroInfographic copy={copy.infographic} />
        </div>
      </div>
    </section>
  )
}
