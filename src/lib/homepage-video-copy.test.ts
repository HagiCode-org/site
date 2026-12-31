import { describe, expect, it } from 'vite-plus/test'

import { SUPPORTED_SITE_LOCALES } from '@/i18n/locale-metadata'
import { getHomepageBrandFilmCopy, getHomepageBrandReplayLink, getHomepageCapabilityEpisodes, getHomepageFieldNotes } from './homepage-video-copy'

describe('homepage video copy', () => {
  it.each(SUPPORTED_SITE_LOCALES)('has every string for %s', (locale) => {
    const copy = [
      getHomepageBrandFilmCopy(locale),
      getHomepageCapabilityEpisodes(locale),
      getHomepageFieldNotes(locale),
      getHomepageBrandReplayLink(locale),
    ]

    // An unresolved key is returned as is.
    expect(JSON.stringify(copy)).not.toMatch(/"(brandFilm|fieldNotes|capabilities|finalCta)\./)
  })

  it('shows eight episodes and the capability episodes with their durations', () => {
    const notes = getHomepageFieldNotes('zh-CN').groups.flatMap((group) => group.notes)

    expect(notes).toHaveLength(8)
    expect(getHomepageCapabilityEpisodes('zh-CN').cadence.label).toBe('看这件事怎么做的 · 3:22')
    expect(getHomepageCapabilityEpisodes('en-US').cadence.label).toBe('See how it is done · 3:01')
  })
})
