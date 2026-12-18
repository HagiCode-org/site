import { describe, expect, it } from 'vite-plus/test'
import { SUPPORTED_SITE_LOCALES } from '@/i18n/locale-metadata'
import {
  buildFaqStructuredData,
  fillTemplate,
  getHomepageCapabilitiesCopy,
  getHomepageFaqCopy,
  getHomepageProofCopy,
  getHomepageUseCasesCopy,
  type HomepageStatsSnapshot,
} from './homepage-extra-copy'
import { summarizeReleases } from '../../scripts/lib/homepage-stats-workflow.mjs'

const stats: HomepageStatsSnapshot = {
  updatedAt: '2026-12-18T16:00:00.000Z',
  releases: {
    recent: [
      { tag: '0.2.13', publishedAt: '2026-12-18T02:51:25.000Z' },
      { tag: '0.2.12', publishedAt: '2026-12-16T09:01:12.000Z' },
    ],
    countInWindow: 11,
    windowDays: 30,
  },
  containerPulls: 30253,
}

describe('homepage extra copy', () => {
  it('fills placeholders and leaves unknown ones visible', () => {
    expect(fillTemplate('Last {days} days, {x}', { days: 30 })).toBe('Last 30 days, {x}')
  })

  it.each(SUPPORTED_SITE_LOCALES)('has no missing keys and no unfilled placeholders for %s', (locale) => {
    const proof = getHomepageProofCopy(locale, stats)
    const useCases = getHomepageUseCasesCopy(locale)
    const capabilities = getHomepageCapabilitiesCopy(locale)
    const faq = getHomepageFaqCopy(locale)
    const everyString = JSON.stringify([proof, useCases, capabilities, faq])

    // A missing key resolves to the key itself, which always contains a dot-separated path.
    expect(everyString).not.toMatch(/"(proof|useCases|capabilities|faq)\.[A-Za-z.]+"/)
    expect(everyString).not.toMatch(/\{(date|days)\}/)
    expect(faq.items).toHaveLength(6)
    expect(useCases.items).toHaveLength(3)
    expect(capabilities.items).toHaveLength(3)
  })

  it('formats the figures from the snapshot only', () => {
    const proof = getHomepageProofCopy('en-US', stats)

    expect(proof.stats.map((stat) => stat.value)).toEqual(['0.2.13', '11', '30,253'])
    expect(proof.stats[1].label).toContain('30')
    expect(proof.recent[0].href).toBe('https://github.com/HagiCode-org/releases/releases/tag/0.2.13')
  })

  it('emits FAQPage structured data that mirrors the visible FAQ', () => {
    const faq = getHomepageFaqCopy('en-US')
    const data = buildFaqStructuredData(faq)

    expect(data['@type']).toBe('FAQPage')
    expect(data.mainEntity.map((entry: { name: string }) => entry.name)).toEqual(faq.items.map((item) => item.question))
  })
})

describe('summarizeReleases', () => {
  const now = new Date('2026-12-18T12:00:00Z')
  const release = (tag: string, publishedAt: string, extra: Record<string, unknown> = {}) => ({ tag_name: tag, published_at: publishedAt, ...extra })

  it('ignores drafts and pre-releases and counts the last 30 days', () => {
    const summary = summarizeReleases(
      [
        release('0.2.13', '2026-12-18T02:00:00Z'),
        release('0.3.0-beta', '2026-12-17T02:00:00Z', { prerelease: true }),
        release('0.2.1', '2026-10-01T00:00:00Z'),
        release('0.2.12', '2026-12-16T00:00:00Z'),
        release('0.2.99', '2026-12-18T01:00:00Z', { draft: true }),
      ],
      now,
    )

    expect(summary.recent.map((entry: { tag: string }) => entry.tag)).toEqual(['0.2.13', '0.2.12', '0.2.1'])
    expect(summary.countInWindow).toBe(2)
  })

  it('refuses a payload with no stable release instead of inventing one', () => {
    expect(() => summarizeReleases([release('1.0.0-rc', '2026-12-01T00:00:00Z', { prerelease: true })], now)).toThrow()
  })
})
