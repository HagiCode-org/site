import { resolveSiteLocale } from '@/i18n/locale-metadata'
import { getLocaleResourceValue } from '@/i18n/resource-lookup'
import { getLinkWithLocale } from '@/lib/shared/links'
import homepageStats from '@/data/homepage-stats.json'

type LocaleInput = string | null | undefined

function getHomeString(locale: LocaleInput, key: string): string {
  const value = getLocaleResourceValue(resolveSiteLocale(locale), 'home', key)
  return typeof value === 'string' ? value : key
}

/** Fill `{name}` placeholders; an unknown placeholder is left visible so a copy typo is caught in review. */
export function fillTemplate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, name: string) => (name in values ? String(values[name]) : match))
}

export interface HomepageStatsSnapshot {
  updatedAt: string
  releases: {
    recent: Array<{ tag: string; publishedAt: string }>
    countInWindow: number
    windowDays: number
  }
  containerPulls: number
}

function formatDate(locale: string, iso: string): string {
  return new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }).format(new Date(iso))
}

export interface HomepageProofCopy {
  title: string
  stats: Array<{ key: 'latest' | 'cadence' | 'pulls'; value: string; label: string; note: string }>
  recentTitle: string
  recent: Array<{ tag: string; date: string; isoDate: string; href: string }>
  allReleases: { label: string; href: string }
  source: string
}

export function getHomepageProofCopy(localeInput: LocaleInput, stats: HomepageStatsSnapshot = homepageStats as HomepageStatsSnapshot): HomepageProofCopy {
  const locale = resolveSiteLocale(localeInput)
  const latest = stats.releases.recent[0]
  const releasesUrl = getLinkWithLocale('releases', locale)
  const numberFormat = new Intl.NumberFormat(locale)

  return {
    title: getHomeString(locale, 'proof.title'),
    stats: [
      {
        key: 'latest',
        value: latest.tag,
        label: getHomeString(locale, 'proof.latest.label'),
        note: fillTemplate(getHomeString(locale, 'proof.latest.note'), { date: formatDate(locale, latest.publishedAt) }),
      },
      {
        key: 'cadence',
        value: numberFormat.format(stats.releases.countInWindow),
        label: fillTemplate(getHomeString(locale, 'proof.cadence.label'), { days: stats.releases.windowDays }),
        note: getHomeString(locale, 'proof.cadence.note'),
      },
      {
        key: 'pulls',
        value: numberFormat.format(stats.containerPulls),
        label: getHomeString(locale, 'proof.pulls.label'),
        note: getHomeString(locale, 'proof.pulls.note'),
      },
    ],
    recentTitle: getHomeString(locale, 'proof.recentTitle'),
    recent: stats.releases.recent.map((release) => ({
      tag: release.tag,
      date: formatDate(locale, release.publishedAt),
      isoDate: release.publishedAt,
      href: `${releasesUrl}/tag/${encodeURIComponent(release.tag)}`,
    })),
    allReleases: { label: getHomeString(locale, 'proof.allReleases'), href: releasesUrl },
    source: fillTemplate(getHomeString(locale, 'proof.source'), { date: formatDate(locale, stats.updatedAt) }),
  }
}

export interface HomepageUseCasesCopy {
  title: string
  description: string
  note: string
  items: Array<{ key: 'solo' | 'multi' | 'away'; title: string; description: string }>
}

export function getHomepageUseCasesCopy(localeInput: LocaleInput): HomepageUseCasesCopy {
  const locale = resolveSiteLocale(localeInput)
  return {
    title: getHomeString(locale, 'useCases.title'),
    description: getHomeString(locale, 'useCases.description'),
    note: getHomeString(locale, 'useCases.note'),
    items: (['solo', 'multi', 'away'] as const).map((key) => ({
      key,
      title: getHomeString(locale, `useCases.items.${key}.title`),
      description: getHomeString(locale, `useCases.items.${key}.description`),
    })),
  }
}

export type HomepageCapabilityKey = 'scheduledPlans' | 'superCommit' | 'skills'

export interface HomepageCapabilitiesCopy {
  title: string
  description: string
  also: string
  link: { label: string; href: string }
  items: Array<{ key: HomepageCapabilityKey; title: string; problem: string; description: string }>
}

export function getHomepageCapabilitiesCopy(localeInput: LocaleInput): HomepageCapabilitiesCopy {
  const locale = resolveSiteLocale(localeInput)
  return {
    title: getHomeString(locale, 'capabilities.title'),
    description: getHomeString(locale, 'capabilities.description'),
    also: getHomeString(locale, 'capabilities.also'),
    link: { label: getHomeString(locale, 'capabilities.link'), href: getLinkWithLocale('productOverview', locale) },
    items: (['scheduledPlans', 'superCommit', 'skills'] as const).map((key) => ({
      key,
      title: getHomeString(locale, `capabilities.items.${key}.title`),
      problem: getHomeString(locale, `capabilities.items.${key}.problem`),
      description: getHomeString(locale, `capabilities.items.${key}.description`),
    })),
  }
}

export interface HomepageFaqCopy {
  title: string
  description: string
  more: { label: string; href: string }
  privacy: { label: string; href: string }
  items: Array<{ key: string; question: string; answer: string }>
}

const FAQ_KEYS = ['free', 'agentCli', 'where', 'proposals', 'chat', 'data'] as const

export function getHomepageFaqCopy(localeInput: LocaleInput): HomepageFaqCopy {
  const locale = resolveSiteLocale(localeInput)
  return {
    title: getHomeString(locale, 'faq.title'),
    description: getHomeString(locale, 'faq.description'),
    more: { label: getHomeString(locale, 'faq.more'), href: getLinkWithLocale('faq', locale) },
    privacy: { label: getHomeString(locale, 'faq.privacy'), href: getLinkWithLocale('privacyPolicy', locale) },
    items: FAQ_KEYS.map((key) => ({
      key,
      question: getHomeString(locale, `faq.items.${key}.q`),
      answer: getHomeString(locale, `faq.items.${key}.a`),
    })),
  }
}

/** schema.org FAQPage for the homepage FAQ: the same questions and answers the page shows, nothing added. */
export function buildFaqStructuredData(copy: HomepageFaqCopy) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: copy.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}

export interface HomepageFinalCtaCopy {
  title: string
  description: string
  primary: { label: string; href: string }
  docs: { label: string; href: string }
}

/** Closing call to action after the FAQ: the same install path as the hero, once more for visitors who read this far. */
export function getHomepageFinalCtaCopy(localeInput: LocaleInput): HomepageFinalCtaCopy {
  const locale = resolveSiteLocale(localeInput)
  return {
    title: getHomeString(locale, 'finalCta.title'),
    description: getHomeString(locale, 'finalCta.description'),
    primary: { label: getHomeString(locale, 'hero.buttons.desktopApp'), href: getLinkWithLocale('desktop', locale) },
    docs: { label: getHomeString(locale, 'hero.buttons.learnMore'), href: getLinkWithLocale('productOverview', locale) },
  }
}
