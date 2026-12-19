import { requireLocaleResourceString } from '@/i18n/resource-lookup'
import { DEFAULT_LOCALE, getSiteLocaleFallbackChain, resolveSiteLocale, type SiteLocale } from '@/i18n/locale-metadata'
import type { FeaturedVideosByProvider, VideoShowcaseItem } from '@/components/home/VideoShowcase'

type LocalizedSitePageCopy<T> = Partial<Record<SiteLocale, T>>

function resolveSitePageCopy<T>(locale: SiteLocale, catalog: LocalizedSitePageCopy<T>, catalogName: string): T {
  for (const candidate of [locale, ...getSiteLocaleFallbackChain(locale)]) {
    const value = catalog[candidate]
    if (value) {
      return value
    }
  }

  const fallbackValue = catalog[DEFAULT_LOCALE]
  if (!fallbackValue) {
    throw new Error(`Missing ${catalogName} fallback for ${DEFAULT_LOCALE}`)
  }

  return fallbackValue
}

const homePageSeoCopy: LocalizedSitePageCopy<{ title: string; description: string }> = {
  'en-US': {
    title: 'HagiCode - AI Coding Workspace for Running Agents in Parallel',
    description:
      'Dispatch several AI coding agents at once, follow every session in Command View, answer only what needs you, then accept and commit with Super Commit. Works with Claude Code, Codex, GitHub Copilot and more. Get it on Microsoft Store.',
  },
  'zh-CN': {
    title: 'HagiCode - 并行指挥多个 Agent 的 AI 编码工作台',
    description: '同时派出多个 AI 编码 Agent，在指挥视图里一眼看全局，只回答真正需要你的问题，再用 Super Commit 验收并提交。沿用 Claude Code、Codex、GitHub Copilot 等你已有的 Agent CLI。可通过 Microsoft Store 获取。',
  },
  'zh-Hant': {
    title: 'HagiCode - 平行指揮多個 Agent 的 AI 編碼工作台',
    description: '同時派出多個 AI 編碼 Agent，在指揮視圖裡一眼看全局，只回答真正需要你的問題，再用 Super Commit 驗收並提交。沿用 Claude Code、Codex、GitHub Copilot 等你已有的 Agent CLI。可透過 Microsoft Store 取得。',
  },
  'ja-JP': {
    title: 'HagiCode - 複数のエージェントを並行して動かす AI コーディングワークスペース',
    description:
      '複数の AI コーディングエージェントを同時に走らせ、コマンドビューで全セッションを一望し、判断が必要なものだけに答えて、Super Commit で確認・コミット。Claude Code・Codex・GitHub Copilot などの既存 Agent CLI をそのまま使えます。Microsoft Store から入手できます。',
  },
  'ko-KR': {
    title: 'HagiCode - 여러 에이전트를 병렬로 돌리는 AI 코딩 워크스페이스',
    description:
      '여러 AI 코딩 에이전트를 동시에 보내고, 커맨드 뷰에서 모든 세션을 한눈에 보며, 필요한 질문에만 답한 뒤 Super Commit으로 검수하고 커밋하세요. Claude Code, Codex, GitHub Copilot 등 쓰던 Agent CLI를 그대로 사용합니다. Microsoft Store에서 받을 수 있습니다.',
  },
  'de-DE': {
    title: 'HagiCode - KI-Coding-Workspace für parallel laufende Agents',
    description:
      'Mehrere KI-Coding-Agents gleichzeitig losschicken, alle Sitzungen in der Befehlsansicht im Blick behalten, nur die nötigen Fragen beantworten und mit Super Commit abnehmen und committen. Funktioniert mit Claude Code, Codex, GitHub Copilot und mehr. Erhältlich im Microsoft Store.',
  },
  'fr-FR': {
    title: 'HagiCode - Espace de codage IA pour piloter des agents en parallèle',
    description:
      "Lancez plusieurs agents de codage IA à la fois, suivez chaque session dans la Vue Commande, ne répondez qu'aux questions qui vous concernent, puis validez et commitez avec Super Commit. Compatible avec Claude Code, Codex, GitHub Copilot et plus. Disponible sur le Microsoft Store.",
  },
  'es-ES': {
    title: 'HagiCode - Espacio de programación con IA para agentes en paralelo',
    description:
      'Lanza varios agentes de programación con IA a la vez, sigue cada sesión en la Vista de comando, responde solo lo que te necesita y acepta y confirma con Super Commit. Funciona con Claude Code, Codex, GitHub Copilot y más. Disponible en Microsoft Store.',
  },
  'pt-BR': {
    title: 'HagiCode - Espaço de programação com IA para agentes em paralelo',
    description:
      'Dispare vários agentes de programação com IA ao mesmo tempo, acompanhe cada sessão na Visualização de comando, responda só ao que precisa de você e aceite e faça o commit com o Super Commit. Funciona com Claude Code, Codex, GitHub Copilot e mais. Disponível na Microsoft Store.',
  },
  'ru-RU': {
    title: 'HagiCode - ИИ-среда для кодинга с параллельными агентами',
    description: 'Запускайте несколько ИИ-агентов для кодинга одновременно, следите за всеми сессиями в виде «Командование», отвечайте только на нужные вопросы, а затем принимайте и коммитьте через Super Commit. Работает с Claude Code, Codex, GitHub Copilot и другими. Доступно в Microsoft Store.',
  },
}

const desktopRuntimeNoteCopy: LocalizedSitePageCopy<{
  label: string
  copy: string
  ariaLabel: string
}> = {
  'en-US': {
    label: 'Fallback',
    copy: 'If package loading fails here, this page redirects to the canonical Index Desktop version history:',
    ariaLabel: 'Package loading fallback notice',
  },
  'zh-CN': {
    label: '回退说明',
    copy: '若此页加载安装包失败，将自动跳转到 canonical 的 Index Desktop 版本历史页：',
    ariaLabel: '安装包加载失败回退说明',
  },
  'zh-Hant': {
    label: '回退說明',
    copy: '若此頁載入安裝套件失敗，將自動跳轉到 canonical 的 Index Desktop 版本歷史頁：',
    ariaLabel: '安裝套件載入失敗回退說明',
  },
  'ja-JP': {
    label: 'フォールバック',
    copy: 'このページでパッケージの読み込みに失敗した場合は、公式の Index Desktop バージョン履歴ページへ移動します：',
    ariaLabel: 'パッケージ読み込み失敗時のフォールバック案内',
  },
  'ko-KR': {
    label: '대체 안내',
    copy: '이 페이지에서 패키지 로딩에 실패하면 공식 Index Desktop 버전 기록 페이지로 이동합니다:',
    ariaLabel: '패키지 로딩 실패 시 대체 안내',
  },
  'de-DE': {
    label: 'Fallback',
    copy: 'Wenn das Laden der Pakete hier fehlschlägt, leitet diese Seite zum kanonischen Index-Desktop-Versionsverlauf weiter:',
    ariaLabel: 'Hinweis zum Fallback bei fehlgeschlagenem Paketladen',
  },
  'fr-FR': {
    label: 'Relais',
    copy: "Si le chargement du paquet échoue ici, cette page redirige vers l'historique canonical des versions Index Desktop :",
    ariaLabel: 'Avis de secours en cas d’échec du chargement du paquet',
  },
  'es-ES': {
    label: 'Alternativa',
    copy: 'Si la carga del paquete falla aquí, esta página redirige al historial de versiones canonical de Index Desktop:',
    ariaLabel: 'Aviso de alternativa por fallo al cargar el paquete',
  },
  'pt-BR': {
    label: 'Fallback',
    copy: 'Se o carregamento do pacote falhar aqui, esta página redireciona para o histórico canonical de versões do Index Desktop:',
    ariaLabel: 'Aviso de fallback para falha no carregamento do pacote',
  },
  'ru-RU': {
    label: 'Резервный путь',
    copy: 'Если загрузка пакета здесь не удалась, эта страница перенаправит на canonical страницу истории версий Index Desktop:',
    ariaLabel: 'Уведомление о резервном переходе при ошибке загрузки пакета',
  },
}

export function getHomePageCopy(locale: SiteLocale) {
  const resolvedLocale = resolveSiteLocale(locale)
  const pageCopy = resolveSitePageCopy(resolvedLocale, homePageSeoCopy, 'home page SEO copy')

  return {
    title: pageCopy.title,
    description: pageCopy.description,
    featuredHomepageVideos: {
      youtube: {
        provider: 'youtube',
        embedId: 'AQ8oSTW6wNQ',
        title: requireLocaleResourceString(resolvedLocale, 'home', 'homepageVideos.overview.youtube.title'),
        description: requireLocaleResourceString(resolvedLocale, 'home', 'homepageVideos.overview.youtube.description'),
        watchUrl: 'https://www.youtube.com/watch?v=AQ8oSTW6wNQ',
        ctaLabel: requireLocaleResourceString(resolvedLocale, 'home', 'homepageVideos.overview.youtube.ctaLabel'),
      },
      bilibili: {
        provider: 'bilibili',
        embedId: 'BV1z4oWB3EpY',
        title: requireLocaleResourceString(resolvedLocale, 'home', 'homepageVideos.overview.bilibili.title'),
        description: requireLocaleResourceString(resolvedLocale, 'home', 'homepageVideos.overview.bilibili.description'),
        watchUrl: 'https://www.bilibili.com/video/BV1z4oWB3EpY/',
        ctaLabel: requireLocaleResourceString(resolvedLocale, 'home', 'homepageVideos.overview.bilibili.ctaLabel'),
      },
    } satisfies FeaturedVideosByProvider,
    supportingHomepageVideos: [
      {
        provider: 'bilibili',
        embedId: 'BV1KxwMzxEVK',
        title: requireLocaleResourceString(resolvedLocale, 'home', 'homepageVideos.supporting.first.title'),
        description: requireLocaleResourceString(resolvedLocale, 'home', 'homepageVideos.supporting.first.description'),
        watchUrl: 'https://www.bilibili.com/video/BV1KxwMzxEVK/',
        ctaLabel: requireLocaleResourceString(resolvedLocale, 'home', 'homepageVideos.supporting.first.ctaLabel'),
      },
      {
        provider: 'bilibili',
        embedId: 'BV1yqPmzTEqP',
        title: requireLocaleResourceString(resolvedLocale, 'home', 'homepageVideos.supporting.second.title'),
        description: requireLocaleResourceString(resolvedLocale, 'home', 'homepageVideos.supporting.second.description'),
        watchUrl: 'https://www.bilibili.com/video/BV1yqPmzTEqP/',
        ctaLabel: requireLocaleResourceString(resolvedLocale, 'home', 'homepageVideos.supporting.second.ctaLabel'),
      },
    ] satisfies VideoShowcaseItem[],
    productOverviewVideoCopy: {
      title: requireLocaleResourceString(resolvedLocale, 'home', 'productOverviewVideo.title'),
    },
    supportingSection: {
      eyebrow: requireLocaleResourceString(resolvedLocale, 'home', 'videoShowcase.eyebrow'),
      title: requireLocaleResourceString(resolvedLocale, 'home', 'videoShowcase.title'),
      description: requireLocaleResourceString(resolvedLocale, 'home', 'videoShowcase.description'),
      supportingLabel: requireLocaleResourceString(resolvedLocale, 'home', 'videoShowcase.supportingLabel'),
    },
  }
}

export function getDesktopPageCopy(locale: SiteLocale) {
  const resolvedLocale = resolveSiteLocale(locale)
  const runtimeNote = resolveSitePageCopy(resolvedLocale, desktopRuntimeNoteCopy, 'desktop runtime note copy')

  return {
    title: requireLocaleResourceString(resolvedLocale, 'desktop', 'desktop.title'),
    description: requireLocaleResourceString(resolvedLocale, 'desktop', 'desktop.description'),
    runtimeNoteLabel: runtimeNote.label,
    runtimeNoteCopy: runtimeNote.copy,
    runtimeNoteAriaLabel: runtimeNote.ariaLabel,
  }
}
