import { useEffect, useRef, useState, useSyncExternalStore, type ImgHTMLAttributes, type SVGProps } from 'react'
import type { HomepageShowcaseCopy } from '@/lib/homepage-section-copy'
import styles from './ShowcaseSection.module.css'

export type ScreenshotId = HomepageShowcaseCopy['screenshots'][number]['id']

export interface ShowcaseSourceSet {
  avif: string
  webp?: string
  src: string
}

export type ShowcaseTheme = 'dark' | 'light'

/** One capture in both site themes: the page shows the one that matches `data-theme`. */
export interface ThemedSourceSet {
  dark: ShowcaseSourceSet
  light: ShowcaseSourceSet
}

export interface ShowcaseImageSources extends ThemedSourceSet {
  width: number
  height: number
  /** One small rendition for the filmstrip and as the lightbox's instant first paint. */
  thumb: ThemedSourceSet
}

export interface ScreenshotItem {
  id: ScreenshotId
  sources: ShowcaseImageSources
  title: string
  description: string
  alt: string
}

/** Slow spring-out used by every authored move in the section. */
export const EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)'

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function formatOrder(index: number) {
  return String(index + 1).padStart(2, '0')
}

/** A broken image must not stall a slide change, so a capture counts as settled after this long. */
const SETTLE_TIMEOUT_MS = 3000

/** The site theme, read from `data-theme` on <html> (set by the inline script in the page head and by the theme toggle). */
function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}

export function useSiteTheme(): ShowcaseTheme {
  return useSyncExternalStore(
    subscribeTheme,
    () => (document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'),
    () => 'light',
  )
}

interface ShotProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet'> {
  sources: ThemedSourceSet
  fallbackLabel: string
  /** Render one theme only (a preload); without it both are rendered and CSS shows the one that matches the page theme. */
  only?: ShowcaseTheme
  /** Called once when the capture is loaded and decoded (or has failed), so it can be shown without a blank frame. */
  onSettled?: () => void
}

interface VariantProps extends Omit<ShotProps, 'sources' | 'only'> {
  theme: ShowcaseTheme
  set: ShowcaseSourceSet
  /** The variant the visitor sees; only that one reports settling, because the other one is never loaded. */
  active: boolean
  single: boolean
}

function ShotVariant({ theme, set, active, single, sizes, fallbackLabel, onSettled, alt, ...imgProps }: VariantProps) {
  const imgRef = useRef<HTMLImageElement>(null)
  const settledRef = useRef(onSettled)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    settledRef.current = onSettled
  })

  useEffect(() => {
    const img = imgRef.current
    if (!img || !active) {
      return undefined
    }

    let done = false
    const finish = () => {
      if (!done) {
        done = true
        settledRef.current?.()
      }
    }
    const settle = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(finish, finish)
      } else {
        finish()
      }
    }

    const timer = window.setTimeout(finish, SETTLE_TIMEOUT_MS)
    img.addEventListener('load', settle)
    img.addEventListener('error', finish)
    if (img.complete) {
      if (img.naturalWidth > 0) {
        settle()
      } else {
        finish()
      }
    }

    return () => {
      done = true
      window.clearTimeout(timer)
      img.removeEventListener('load', settle)
      img.removeEventListener('error', finish)
    }
  }, [active])

  const className = single ? undefined : theme === 'dark' ? styles.variantDark : styles.variantLight

  if (failed) {
    return (
      <span className={[styles.fallback, className].filter(Boolean).join(' ')} role="img" aria-label={alt}>
        {fallbackLabel}
      </span>
    )
  }

  return (
    <picture className={className} data-theme-variant={theme}>
      <source type="image/avif" srcSet={set.avif} sizes={sizes} />
      {set.webp ? <source type="image/webp" srcSet={set.webp} sizes={sizes} /> : null}
      <img ref={imgRef} src={set.src} alt={alt} decoding="async" onError={() => setFailed(true)} {...imgProps} />
    </picture>
  )
}

export function Shot({ sources, only, ...props }: ShotProps) {
  const theme = useSiteTheme()
  // A hidden variant stays lazy: a browser does not fetch a lazy image that is not displayed.
  const { loading, ...rest } = props
  return (
    <>
      {(['dark', 'light'] as const)
        .filter((variant) => !only || variant === only)
        .map((variant) => (
          <ShotVariant
            key={variant}
            theme={variant}
            set={sources[variant]}
            active={variant === theme}
            single={Boolean(only)}
            loading={only ? loading : 'lazy'}
            {...rest}
            onSettled={variant === theme ? props.onSettled : undefined}
          />
        ))}
    </>
  )
}

function Icon({ children, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>
      {children}
    </svg>
  )
}

export function ChevronIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <Icon>
      <path d={direction === 'left' ? 'M12.5 4.5 7 10l5.5 5.5' : 'M7.5 4.5 13 10l-5.5 5.5'} />
    </Icon>
  )
}

export function ExpandIcon() {
  return (
    <Icon>
      <path d="M12 4h4v4M8 16H4v-4M16 4l-4.5 4.5M4 16l4.5-4.5" />
    </Icon>
  )
}

export function ZoomIcon({ out }: { out: boolean }) {
  return (
    <Icon>
      <circle cx="9" cy="9" r="5" />
      <path d="m13 13 3.5 3.5M7 9h4" />
      {out ? null : <path d="M9 7v4" />}
    </Icon>
  )
}

export function CloseIcon() {
  return (
    <Icon>
      <path d="M5 5l10 10M15 5 5 15" />
    </Icon>
  )
}
