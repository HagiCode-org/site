import { describe, expect, it } from 'vite-plus/test'

import { getPageTranslationResources, getServerTranslationResources } from './translation-resources'
import { getTranslation } from './ui'

describe('site i18n translation lookup', () => {
  const serverResources = getServerTranslationResources()

  it('resolves numeric path segments inside YAML arrays', () => {
    const { t } = getTranslation('en-US', { resources: serverResources })

    expect(t('features.workspace.items.vault')).toContain('Folders outside the repo')
    expect(t('features.convenient.agentMatrix.agents.claude.instances.1')).toBe('Check design')
  })

  it('falls back to the key when an array index does not exist', () => {
    const { t } = getTranslation('en-US', { resources: serverResources })

    expect(t('features.convenient.agentMatrix.agents.claude.instances.99')).toBe('features.convenient.agentMatrix.agents.claude.instances.99')
  })

  it('uses localized Workspace card subtitles outside the base locale', () => {
    const englishSubtitle = 'Repositories, references, skills and commits in one project'

    expect(getTranslation('zh-CN', { resources: serverResources }).t('features.workspace.subtitle')).toBe('仓库、资料、技能与提交，收进同一个项目')
    expect(getTranslation('zh-Hant', { resources: serverResources }).t('features.workspace.subtitle')).toBe('儲存庫、資料、技能與提交，收進同一個專案')
    for (const locale of ['ja-JP', 'ko-KR', 'de-DE', 'fr-FR', 'es-ES', 'pt-BR', 'ru-RU']) {
      expect(getTranslation(locale, { resources: serverResources }).t('features.workspace.subtitle')).not.toBe(englishSubtitle)
    }
  })

  it('localizes the workflow board title outside the base locale', () => {
    const englishTitle = 'Many agents, every stage, always running'

    expect(getTranslation('zh-CN', { resources: serverResources }).t('workflowBoard.title')).toBe('多个 Agent，每个阶段，持续运行')
    expect(getTranslation('zh-Hant', { resources: serverResources }).t('workflowBoard.title')).toBe('多個 Agent，每個階段，持續運行')
    expect(getTranslation('ja-JP', { resources: serverResources }).t('workflowBoard.title')).not.toBe(englishTitle)
    expect(getTranslation('ko-KR', { resources: serverResources }).t('workflowBoard.title')).not.toBe(englishTitle)
    expect(getTranslation('de-DE', { resources: serverResources }).t('workflowBoard.title')).not.toBe(englishTitle)
    expect(getTranslation('fr-FR', { resources: serverResources }).t('workflowBoard.title')).not.toBe(englishTitle)
    expect(getTranslation('es-ES', { resources: serverResources }).t('workflowBoard.title')).not.toBe(englishTitle)
    expect(getTranslation('pt-BR', { resources: serverResources }).t('workflowBoard.title')).not.toBe(englishTitle)
    expect(getTranslation('ru-RU', { resources: serverResources }).t('workflowBoard.title')).not.toBe(englishTitle)
  })

  it('supports page-scoped resource subsets with locale fallback intact', () => {
    const homeOnlyResources = getPageTranslationResources('zh-Hant', ['home'])
    const { t } = getTranslation('zh-Hant', { resources: homeOnlyResources })

    expect(t('workflowBoard.title')).toBe('多個 Agent，每個階段，持續運行')
    expect(t('navbar.home')).toBe('navbar.home')
  })
})
