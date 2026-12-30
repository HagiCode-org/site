import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vite-plus/test'

import { SHOWCASE_SCREENSHOT_KEYS } from '@/lib/homepage-section-copy'

const kebab = (key: string) => key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)

const languages = ['en', 'zh'] as const
const themes = ['dark', 'light'] as const

const homePageSource = readFileSync(new URL('./HomePage.astro', import.meta.url), 'utf8')
const siteAssetUrlsSource = readFileSync(new URL('../assets/siteAssetUrls.ts', import.meta.url), 'utf8')

describe('homepage showcase image delivery', () => {
  it('shows twenty-three product areas', () => {
    expect(SHOWCASE_SCREENSHOT_KEYS).toHaveLength(23)
    expect(new Set(SHOWCASE_SCREENSHOT_KEYS).size).toBe(SHOWCASE_SCREENSHOT_KEYS.length)
  })

  it.each(SHOWCASE_SCREENSHOT_KEYS)('ships %s in English and Chinese, dark and light', (key) => {
    for (const language of languages) {
      for (const theme of themes) {
        const file = new URL(`../assets/img/home/showcase/${kebab(key)}-${language}-${theme}.avif`, import.meta.url)
        expect(existsSync(file), `${kebab(key)}-${language}-${theme}.avif must exist`).toBe(true)
      }
    }
  })

  it('imports the captures by glob with no query, so they stay processed assets', () => {
    expect(homePageSource).toContain("import.meta.glob<ImageMetadata>('../assets/img/home/showcase/*.avif', { eager: true, import: 'default' })")
    expect(homePageSource).not.toMatch(/img\/home\/showcase[^']*\?/u)
  })

  it('keeps the captures out of the URL-only asset map', () => {
    expect(siteAssetUrlsSource, 'captures must not be mapped in siteAssetUrls.ts').not.toContain('home/showcase')
  })
})
