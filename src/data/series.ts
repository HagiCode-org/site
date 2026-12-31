/**
 * The brand film and the 《HagiCode 实战录》 episodes, read from the committed snapshot of the gallery's list
 * (`pnpm run sync:series`). Every film exists in Chinese and English: Chinese pages play the Chinese one, all other
 * languages the English one. The files stay on video.hagicode.com; watch pages live on gallery.hagicode.com.
 */
import snapshot from './series.snapshot.json'
import type { SeriesVideo, VideoText } from './series-media'

export interface SeriesEntry {
  id: string
  /** The brand film has no episode number. */
  episode?: number
  zh: VideoText
  en: VideoText
}

export * from './series-media'

export const SERIES: readonly SeriesEntry[] = snapshot

export const BRAND_FILM_ID = 'brand-film'

const GALLERY_ORIGIN = 'https://gallery.hagicode.com'
const GALLERY_DEFAULT_LOCALE = 'en-US'

/** A gallery page in the visitor's language: English at the root, the other nine under `/<locale>/`. */
function galleryUrl(locale: string, path: string): string {
  return `${GALLERY_ORIGIN}${locale === GALLERY_DEFAULT_LOCALE ? '' : `/${locale}`}${path}`
}

export function getGallerySeriesUrl(locale: string): string {
  return galleryUrl(locale, '/videos/series/')
}

export function getSeriesVideo(id: string, locale: string): SeriesVideo {
  const entry = SERIES.find((candidate) => candidate.id === id)
  if (!entry) throw new Error(`Unknown series video ${id}: run pnpm run sync:series`)
  const chinese = locale === 'zh-CN' || locale === 'zh-Hant'

  return {
    ...(chinese ? entry.zh : entry.en),
    id: entry.id,
    episode: entry.episode,
    language: chinese ? 'zh-CN' : 'en',
    watchUrl: galleryUrl(locale, `/videos/series/${entry.id}/`),
  }
}
