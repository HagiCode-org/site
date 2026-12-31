// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'

import { BRAND_FILM_ID, getSeriesVideo } from '@/data/series'
import { setupGaClickHarness, stubMatchMedia } from '@/lib/analytics/test-harness'
import { getHomepageBrandFilmCopy } from '@/lib/homepage-video-copy'
import BrandFilm from './BrandFilm'

stubMatchMedia()
HTMLMediaElement.prototype.play = vi.fn(() => Promise.resolve())
const harness = setupGaClickHarness()

describe('BrandFilm analytics', () => {
  afterEach(() => harness.cleanup())

  const props = { video: getSeriesVideo(BRAND_FILM_ID, 'en-US'), copy: getHomepageBrandFilmCopy('en-US') }

  it.each([
    ['the poster', 'a[data-ga-label="brandFilmPlay"]', 'brandFilmPlay'],
    ['the sound button', 'button[data-ga-label="brandFilmSound"]', 'brandFilmSound'],
    ['the replay button', 'button[data-ga-label="brandFilmReplay"]', 'brandFilmReplay'],
  ])('reports %s once', async (_name, selector, label) => {
    const container = await harness.render(<BrandFilm {...props} />)

    harness.click(container.querySelector(selector)!)

    expect(harness.gtag).toHaveBeenCalledTimes(1)
    expect(harness.gtag).toHaveBeenCalledWith('event', 'link_click', expect.objectContaining({ event_label: label, link_location: 'home_hero' }))
  })
})
