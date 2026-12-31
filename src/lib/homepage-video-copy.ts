/** Copy and data of the homepage videos: brand film, capability episodes, field notes and the closing replay link. */
import { resolveSiteLocale } from '@/i18n/locale-metadata'
import { getLocaleResourceValue } from '@/i18n/resource-lookup'
import { fillTemplate, type HomepageCapabilityKey } from '@/lib/homepage-extra-copy'
import { BRAND_FILM_ID, formatDuration, getGallerySeriesUrl, getSeriesVideo, type SeriesVideo } from '@/data/series'
import { CAPABILITY_EPISODES, FIELD_NOTE_GROUPS } from '@/data/series-selection'
import type { BrandFilmCopy } from '@/components/home/BrandFilm'

type LocaleInput = string | null | undefined

function reader(localeInput: LocaleInput) {
  const locale = resolveSiteLocale(localeInput)
  const text = (key: string): string => {
    const value = getLocaleResourceValue(locale, 'home', key)
    return typeof value === 'string' ? value : key
  }
  return { locale, text }
}

export function getHomepageBrandFilmCopy(localeInput: LocaleInput): BrandFilmCopy {
  const { text } = reader(localeInput)
  return {
    title: text('brandFilm.title'),
    play: text('brandFilm.play'),
    soundOn: text('brandFilm.soundOn'),
    soundOff: text('brandFilm.soundOff'),
    replay: text('brandFilm.replay'),
    caption: text('brandFilm.caption'),
  }
}

export function getHomepageCapabilityEpisodes(localeInput: LocaleInput): Record<HomepageCapabilityKey, { video: SeriesVideo; label: string }> {
  const { locale, text } = reader(localeInput)
  return Object.fromEntries(
    Object.entries(CAPABILITY_EPISODES).map(([key, id]) => {
      const video = getSeriesVideo(id, locale)
      return [key, { video, label: fillTemplate(text('capabilities.watch'), { duration: formatDuration(video.duration) }) }]
    }),
  ) as Record<HomepageCapabilityKey, { video: SeriesVideo; label: string }>
}

export interface FieldNote {
  video: SeriesVideo
  /** The problem the episode solves, in the page's language. */
  problem: string
  number: string
  duration: string
  playLabel: string
}

export interface FieldNotesCopy {
  title: string
  description: string
  watchOnGallery: string
  allEpisodes: { label: string; href: string }
  groups: Array<{ key: string; title: string; notes: FieldNote[] }>
}

export function getHomepageFieldNotes(localeInput: LocaleInput): FieldNotesCopy {
  const { locale, text } = reader(localeInput)
  return {
    title: text('fieldNotes.title'),
    description: text('fieldNotes.description'),
    watchOnGallery: text('fieldNotes.watchOnGallery'),
    allEpisodes: { label: text('fieldNotes.allEpisodes'), href: getGallerySeriesUrl(locale) },
    groups: FIELD_NOTE_GROUPS.map((group) => ({
      key: group.key,
      title: text(`fieldNotes.groups.${group.key}`),
      notes: group.episodes.map((id) => {
        const video = getSeriesVideo(id, locale)
        const problem = text(`fieldNotes.episodes.${id}`)
        return {
          video,
          problem,
          number: fillTemplate(text('fieldNotes.episodeNumber'), { number: video.episode! }),
          duration: formatDuration(video.duration),
          playLabel: fillTemplate(text('fieldNotes.play'), { title: problem }),
        }
      }),
    })),
  }
}

export function getHomepageBrandReplayLink(localeInput: LocaleInput): { label: string; href: string } {
  const { locale, text } = reader(localeInput)
  return { label: text('finalCta.replayFilm'), href: getSeriesVideo(BRAND_FILM_ID, locale).watchUrl }
}
