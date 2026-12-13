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
  lunarNewYearMode: string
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
  /** Copy for the hero infographic: the image carries the labels, this is its text alternative and its build input. */
  infographic: {
    alt: string
    agentsLabel: string
    sessions: string
    stages: Array<{ key: 'understand' | 'scope' | 'execute' | 'keep'; title: string; caption: string }>
  }
  buttons: {
    desktopApp: string
    learnMore: string
  }
  windowsStoreLabel: string
  windowsStoreAriaLabel: string
  ctaGroupLabel: string
}

export interface HomepageWorkflowBoardCopy {
  title: string
  description: string
  illustrative: string
  /** Screen-reader summary of the diagram; `{agents}` and `{stages}` are replaced with localized lists. */
  diagramLabel: string
  loopLabel: string
  pause: string
  play: string
  headerSummary: string
  tasks: string[]
  steps: string[]
  activeStates: string[]
  completedState: string
}

export interface HomepageInteractiveCopy {
  navbar: HomepageNavbarCopy
  themeToggle: HomepageThemeToggleCopy
  languageSwitcher: HomepageLanguageSwitcherCopy
  hero: HomepageHeroCopy
  workflowBoard: HomepageWorkflowBoardCopy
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
    lunarNewYearMode: requireLocaleResourceString(resolvedLocale, 'common', 'themeToggle.lunarNewYearMode'),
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
    },
    windowsStoreLabel: requireLocaleResourceString(resolvedLocale, 'home', 'homepageVideos.hero.windowsStoreLabel'),
    windowsStoreAriaLabel: requireLocaleResourceString(resolvedLocale, 'home', 'homepageVideos.hero.windowsStoreAriaLabel'),
    ctaGroupLabel: requireLocaleResourceString(resolvedLocale, 'home', 'homepageVideos.hero.ctaGroupLabel'),
  }
}

export function getHeroWorkflowBoardCopy(locale: SiteLocale): HomepageWorkflowBoardCopy {
  const resolvedLocale = resolveLocale(locale)
  const read = (key: string) => requireLocaleResourceString(resolvedLocale, 'home', `workflowBoard.${key}`)
  const readList = (key: string) => [0, 1, 2, 3].map((index) => read(`${key}.${index}`))

  return {
    title: read('title'),
    description: read('description'),
    illustrative: read('illustrative'),
    diagramLabel: read('diagramLabel'),
    loopLabel: read('loopLabel'),
    pause: read('pause'),
    play: read('play'),
    headerSummary: read('headerSummary'),
    tasks: readList('tasks'),
    steps: readList('steps'),
    activeStates: readList('activeStates'),
    completedState: read('completedState'),
  }
}

export function getHomepageInteractiveCopy(locale: SiteLocale): HomepageInteractiveCopy {
  return {
    navbar: getHomepageNavbarCopy(locale),
    themeToggle: getHomepageThemeToggleCopy(locale),
    languageSwitcher: getHomepageLanguageSwitcherCopy(locale),
    hero: getHomepageHeroCopy(locale),
    workflowBoard: getHeroWorkflowBoardCopy(locale),
  }
}
