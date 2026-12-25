import { requireLocaleResourceString } from '@/i18n/resource-lookup'
import { resolveSiteLocale, type SiteLocale } from '@/i18n/locale-metadata'

export interface HomepageNavbarCopy {
  home: string
  docs: string
  support: string
  mobileOpenMenu: string
  mobileCloseMenu: string
  mobileNav: string
}

export interface HomepageThemeToggleCopy {
  darkMode: string
  lightMode: string
}

export interface HomepageLanguageSwitcherCopy {
  label: string
  dialogTitle: string
  currentLocaleLabel: string
  close: string
  selectedState: string
}

export interface HomepageHeroCopy {
  headline: string
  subheadline: string
  storeRecommended: string
  storeNote: string
  /** Copy for the hero infographic (HeroInfographic): `alt` is its accessible name, the rest is its visible text. */
  infographic: {
    alt: string
    agentsLabel: string
    sessions: string
    stages: Array<{ key: 'understand' | 'scope' | 'execute' | 'keep'; title: string; caption: string }>
  }
  buttons: {
    desktopApp: string
    learnMore: string
    webDemo: string
    desktopDemo: string
  }
  /** Says where the online demos run and that their data is made up. */
  demoNote: string
  /** One line that says which install path fits which platform, shown under the install dock. */
  installHint: string
  windowsStoreLabel: string
  windowsStoreAriaLabel: string
  ctaGroupLabel: string
}

export interface HomepageCommandWallCopy {
  title: string
  description: string
  illustrative: string
  /** Screen-reader label of the tile list. */
  diagramLabel: string
  status: {
    needsYou: string
    running: string
  }
  /** Shown on a tile after the visitor picks an option; `{answer}` is the chosen option. */
  answered: string
  allClear: string
  replay: string
  tiles: {
    rounding: { title: string; question: string; options: string[] }
    theme: { title: string; question: string; options: string[] }
    sync: { title: string; line: string }
    search: { title: string; line: string }
    webhook: { title: string; line: string }
    docs: { title: string; line: string }
  }
}

export interface HomepageInteractiveCopy {
  navbar: HomepageNavbarCopy
  themeToggle: HomepageThemeToggleCopy
  languageSwitcher: HomepageLanguageSwitcherCopy
  hero: HomepageHeroCopy
  commandWall: HomepageCommandWallCopy
}

function resolveLocale(locale: SiteLocale) {
  return resolveSiteLocale(locale)
}

export function getHomepageNavbarCopy(locale: SiteLocale): HomepageNavbarCopy {
  const resolvedLocale = resolveLocale(locale)

  return {
    home: requireLocaleResourceString(resolvedLocale, 'common', 'navbar.home'),
    docs: requireLocaleResourceString(resolvedLocale, 'common', 'navbar.docs'),
    support: requireLocaleResourceString(resolvedLocale, 'common', 'navbar.support'),
    mobileOpenMenu: requireLocaleResourceString(resolvedLocale, 'common', 'navbar.mobileOpenMenu'),
    mobileCloseMenu: requireLocaleResourceString(resolvedLocale, 'common', 'navbar.mobileCloseMenu'),
    mobileNav: requireLocaleResourceString(resolvedLocale, 'common', 'navbar.mobileNav'),
  }
}

export function getHomepageThemeToggleCopy(locale: SiteLocale): HomepageThemeToggleCopy {
  const resolvedLocale = resolveLocale(locale)

  return {
    darkMode: requireLocaleResourceString(resolvedLocale, 'common', 'themeToggle.darkMode'),
    lightMode: requireLocaleResourceString(resolvedLocale, 'common', 'themeToggle.lightMode'),
  }
}

export function getHomepageLanguageSwitcherCopy(locale: SiteLocale): HomepageLanguageSwitcherCopy {
  const resolvedLocale = resolveLocale(locale)

  return {
    label: requireLocaleResourceString(resolvedLocale, 'common', 'languageSwitcher.label'),
    dialogTitle: requireLocaleResourceString(resolvedLocale, 'common', 'languageSwitcher.dialogTitle'),
    currentLocaleLabel: requireLocaleResourceString(resolvedLocale, 'common', 'languageSwitcher.currentLocaleLabel'),
    close: requireLocaleResourceString(resolvedLocale, 'common', 'languageSwitcher.close'),
    selectedState: requireLocaleResourceString(resolvedLocale, 'common', 'languageSwitcher.selectedState'),
  }
}

export function getHomepageHeroCopy(locale: SiteLocale): HomepageHeroCopy {
  const resolvedLocale = resolveLocale(locale)

  return {
    headline: requireLocaleResourceString(resolvedLocale, 'home', 'hero.headline'),
    subheadline: requireLocaleResourceString(resolvedLocale, 'home', 'hero.subheadline'),
    storeRecommended: requireLocaleResourceString(resolvedLocale, 'home', 'hero.storeRecommended'),
    storeNote: requireLocaleResourceString(resolvedLocale, 'home', 'hero.storeNote'),
    infographic: {
      alt: requireLocaleResourceString(resolvedLocale, 'home', 'hero.infographic.alt'),
      agentsLabel: requireLocaleResourceString(resolvedLocale, 'home', 'hero.infographic.agentsLabel'),
      sessions: requireLocaleResourceString(resolvedLocale, 'home', 'hero.infographic.sessions'),
      stages: (['understand', 'scope', 'execute', 'keep'] as const).map((key) => ({
        key,
        title: requireLocaleResourceString(resolvedLocale, 'home', `hero.infographic.stages.${key}.title`),
        caption: requireLocaleResourceString(resolvedLocale, 'home', `hero.infographic.stages.${key}.caption`),
      })),
    },
    buttons: {
      desktopApp: requireLocaleResourceString(resolvedLocale, 'home', 'hero.buttons.desktopApp'),
      learnMore: requireLocaleResourceString(resolvedLocale, 'home', 'hero.buttons.learnMore'),
      webDemo: requireLocaleResourceString(resolvedLocale, 'home', 'hero.buttons.webDemo'),
      desktopDemo: requireLocaleResourceString(resolvedLocale, 'home', 'hero.buttons.desktopDemo'),
    },
    demoNote: requireLocaleResourceString(resolvedLocale, 'home', 'hero.demoNote'),
    installHint: requireLocaleResourceString(resolvedLocale, 'home', 'hero.installHint'),
    windowsStoreLabel: requireLocaleResourceString(resolvedLocale, 'home', 'homepageVideos.hero.windowsStoreLabel'),
    windowsStoreAriaLabel: requireLocaleResourceString(resolvedLocale, 'home', 'homepageVideos.hero.windowsStoreAriaLabel'),
    ctaGroupLabel: requireLocaleResourceString(resolvedLocale, 'home', 'homepageVideos.hero.ctaGroupLabel'),
  }
}

export function getHeroCommandWallCopy(locale: SiteLocale): HomepageCommandWallCopy {
  const resolvedLocale = resolveLocale(locale)
  const read = (key: string) => requireLocaleResourceString(resolvedLocale, 'home', `commandWall.${key}`)

  return {
    title: read('title'),
    description: read('description'),
    illustrative: read('illustrative'),
    diagramLabel: read('diagramLabel'),
    status: { needsYou: read('status.needsYou'), running: read('status.running') },
    answered: read('answered'),
    allClear: read('allClear'),
    replay: read('replay'),
    tiles: {
      rounding: { title: read('tiles.rounding.title'), question: read('tiles.rounding.question'), options: [read('tiles.rounding.options.0'), read('tiles.rounding.options.1')] },
      theme: { title: read('tiles.theme.title'), question: read('tiles.theme.question'), options: [read('tiles.theme.options.0'), read('tiles.theme.options.1')] },
      sync: { title: read('tiles.sync.title'), line: read('tiles.sync.line') },
      search: { title: read('tiles.search.title'), line: read('tiles.search.line') },
      webhook: { title: read('tiles.webhook.title'), line: read('tiles.webhook.line') },
      docs: { title: read('tiles.docs.title'), line: read('tiles.docs.line') },
    },
  }
}

export function getHomepageInteractiveCopy(locale: SiteLocale): HomepageInteractiveCopy {
  return {
    navbar: getHomepageNavbarCopy(locale),
    themeToggle: getHomepageThemeToggleCopy(locale),
    languageSwitcher: getHomepageLanguageSwitcherCopy(locale),
    hero: getHomepageHeroCopy(locale),
    commandWall: getHeroCommandWallCopy(locale),
  }
}
