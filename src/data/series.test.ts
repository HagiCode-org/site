import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vite-plus/test'

import { buildSnapshot, SNAPSHOT } from '../../scripts/sync-series.mjs'
import { BRAND_FILM_ID, formatDuration, getGallerySeriesUrl, getSeriesVideo, SERIES } from './series'

describe('series snapshot', () => {
  it('is exactly what the sync script writes for its own content', () => {
    const committed = readFileSync(SNAPSHOT, 'utf8')

    expect(buildSnapshot(JSON.parse(committed).reverse())).toBe(committed)
  })

  it('starts with the brand film and lists the episodes in order', () => {
    expect(SERIES[0].id).toBe(BRAND_FILM_ID)
    const episodes = SERIES.slice(1).map((entry) => entry.episode!)
    expect(episodes).toEqual([...episodes].sort((a, b) => a - b))
  })

  it.each([
    ['zh-CN', '.zh.', 'https://gallery.hagicode.com/zh-CN/videos/series/brand-film/'],
    ['zh-Hant', '.zh.', 'https://gallery.hagicode.com/zh-Hant/videos/series/brand-film/'],
    ['en-US', '.en.', 'https://gallery.hagicode.com/videos/series/brand-film/'],
    ['ja-JP', '.en.', 'https://gallery.hagicode.com/ja-JP/videos/series/brand-film/'],
  ])('gives %s its language and watch page', (locale, language, watchUrl) => {
    const video = getSeriesVideo(BRAND_FILM_ID, locale)

    expect(video.landscape.h264).toContain(language)
    expect(video.portrait.h264).toContain(language)
    expect(video.watchUrl).toBe(watchUrl)
  })

  it('formats durations and the list page URL', () => {
    expect(formatDuration(45)).toBe('0:45')
    expect(formatDuration(202)).toBe('3:22')
    expect(getGallerySeriesUrl('en-US')).toBe('https://gallery.hagicode.com/videos/series/')
  })
})
