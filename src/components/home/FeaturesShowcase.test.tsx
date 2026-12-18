import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vite-plus/test'

import { getHomepageFeaturesCopy, type HomepageCliProfile } from '@/lib/homepage-section-copy'
import { SUPPORTED_AGENT_CLIS } from '@/lib/supported-agent-clis'
import { getHomepageCliProfiles } from '@/lib/structured-articles.mjs'

import FeaturesShowcase from './FeaturesShowcase'

describe('FeaturesShowcase', () => {
  it('renders the two focus cards without unsourced numbers, retired content or the OpenSpec stage animation', () => {
    const markup = renderToStaticMarkup(<FeaturesShowcase copy={getHomepageFeaturesCopy('en')} />)

    expect(markup).not.toContain('Propose big changes first, then execute')
    expect(markup).not.toContain('openspec validate')
    expect(markup).not.toContain('What each change leaves behind')
    expect(markup).toContain('Run many agents in parallel and answer only what needs you')
    expect(markup).toContain('Example setup')
    expect(markup).toContain('Repositories, references, skills and commits in one project')
    expect(markup).not.toContain('Every agent gets a face, a personality and a world to live in')

    for (const retired of ['300', '10x', 'Lv.27', '12.8M', 'LIVE ROUTING', 'Captain roster', 'Proposal Dungeon', 'Battle report', 'Imperial Court', 'Daily Achievements']) {
      expect(markup).not.toContain(retired)
    }
  })

  it('builds the CLI bay from the comparison articles without quoting how many CLIs are supported', () => {
    const copy = getHomepageFeaturesCopy('en')
    const profiles = getHomepageCliProfiles('en') as HomepageCliProfile[]
    const markup = renderToStaticMarkup(<FeaturesShowcase copy={copy} cliProfiles={profiles} />)
    const visibleText = markup
      .replace(/<[^>]*>/g, ' ')
      .replace(/&#x27;/g, "'")
      .replace(/&amp;/g, '&')

    expect(profiles.length).toBeGreaterThan(10)
    for (const profile of profiles) {
      expect(profile.whatItIs, profile.key).toBeTruthy()
      expect(profile.models, profile.key).toBeTruthy()
      expect(profile.start, profile.key).toBeTruthy()
      expect(profile.href, profile.key).toMatch(/-vs-hagicode\/$/)
      expect(markup).toContain(`>${profile.shortName}<`)
    }

    // The first profile is open: its own article text and a link to that article are on the page.
    expect(visibleText).toContain(profiles[0].whatItIs)
    expect(markup).toContain(`href="${profiles[0].href}"`)
    expect(visibleText).toContain('Agent CLIs you can equip')
    expect(visibleText).toContain('Compatible model')

    expect(visibleText).not.toMatch(/\b13\b/)
    expect(visibleText).not.toMatch(/currently supported/i)
    expect(visibleText).not.toMatch(/\b(three|nine) (lanes|instances)\b/i)
    expect(markup).not.toContain('OmniRoute')
  })

  it('hides the CLI bay when no article data is available', () => {
    const markup = renderToStaticMarkup(<FeaturesShowcase copy={getHomepageFeaturesCopy('en')} />)

    expect(markup).not.toContain('Agent CLIs you can equip')
  })

  it('lists every supported Agent CLI that has no comparison article, without counting them', () => {
    const copy = getHomepageFeaturesCopy('en')
    const profiles = getHomepageCliProfiles('en') as HomepageCliProfile[]
    const markup = renderToStaticMarkup(<FeaturesShowcase copy={copy} cliProfiles={profiles} />)
    const profiled = new Set(profiles.map((profile) => profile.key))
    const missing = SUPPORTED_AGENT_CLIS.filter((cli) => !profiled.has(cli.key))

    expect(missing.map((cli) => cli.key)).toEqual(expect.arrayContaining(['antigravity', 'grok-build']))
    expect(markup).toContain('Also supported')
    for (const cli of missing) {
      expect(markup).toContain(cli.name)
    }
    expect(markup).not.toContain('Qwen')
  })

  it('shows the Workspace card with MonoSpecs, Vault, Skills and Super Commit, in English only', () => {
    const copy = getHomepageFeaturesCopy('en')
    const markup = renderToStaticMarkup(<FeaturesShowcase copy={copy} />)

    expect(copy.workspace.items.map((item) => item.key)).toEqual(['monospecs', 'vault', 'skills', 'superCommit'])
    for (const name of ['MonoSpecs', 'Vault', 'Skills', 'Super Commit']) {
      expect(markup).toContain(name)
    }
    expect(markup).toContain('optional extras')
    expect(markup).not.toMatch(/[\u4e00-\u9fff]/)
  })

  it('resolves every Workspace card key in every locale', () => {
    for (const locale of ['zh-CN', 'zh-Hant', 'ja-JP', 'ko-KR', 'de-DE', 'fr-FR', 'es-ES', 'pt-BR', 'ru-RU']) {
      const { workspace, convenient } = getHomepageFeaturesCopy(locale)
      const values = [workspace.title, workspace.subtitle, workspace.description, workspace.note, convenient.cliBay.more, ...workspace.items.map((item) => item.description)]

      for (const value of values) {
        expect(value, locale).toBeTruthy()
        expect(value, locale).not.toMatch(/^features\./)
      }
    }
  })
})
