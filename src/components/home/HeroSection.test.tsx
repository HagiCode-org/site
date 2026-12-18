import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vite-plus/test'

import { getHomepageInteractiveCopy } from '@/lib/homepage-runtime-copy'
import { SUPPORTED_AGENT_CLIS } from '@/lib/supported-agent-clis'
import HeroSection from './HeroSection'
import type { FeaturedVideosByProvider } from './video-showcase-model'

const featuredVideos: FeaturedVideosByProvider = {
  youtube: {
    provider: 'youtube',
    embedId: 'AQ8oSTW6wNQ',
    title: 'Hagicode YouTube',
    description: 'YouTube video.',
    watchUrl: 'https://www.youtube.com/watch?v=AQ8oSTW6wNQ',
    ctaLabel: 'Open on YouTube',
  },
  bilibili: {
    provider: 'bilibili',
    embedId: 'BV1z4oWB3EpY',
    title: 'Hagicode Bilibili',
    description: 'Bilibili video.',
    watchUrl: 'https://www.bilibili.com/video/BV1z4oWB3EpY/',
    ctaLabel: 'Open on Bilibili',
  },
}

describe('HeroSection', () => {
  it('has no Steam button and leads with the Microsoft Store badge', () => {
    const copy = getHomepageInteractiveCopy('en-US')
    const markup = renderToStaticMarkup(<HeroSection locale="en-US" copy={copy.hero} wallCopy={copy.commandWall} />)

    expect(markup).toContain('data-windows-store-entry="site-home-hero"')
    expect(markup).toContain('<ms-store-badge')
    expect(markup).toContain('productid="9N3PM0N3SVDW"')
    expect(markup).toContain('language="en-us"')
    expect(markup).toContain('size="large"')
    expect(markup.indexOf('ms-store-badge')).toBeLessThan(markup.indexOf('Install Desktop App'))
    expect(markup).toContain('Auto-updates')
    expect(markup).not.toContain('Recommended')
    expect(markup).not.toContain('data-steam-entry="site-home-hero"')
    expect(markup).not.toContain('>Steam<')
  })

  it('keeps the wordmark readable as one "Hagicode" heading with a decorative outline layer', () => {
    const copy = getHomepageInteractiveCopy('en-US')
    const markup = renderToStaticMarkup(<HeroSection locale="en-US" copy={copy.hero} wallCopy={copy.commandWall} />)
    const heading = markup.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? ''
    const readable = heading.replace(/<span[^>]*aria-hidden="true"[^>]*>(?:<span[^>]*><\/span>)*<\/span>/g, '').replace(/<[^>]+>/g, '')

    expect(readable).toBe('Hagicode')
    expect(heading).toContain('data-run="intro"')
    expect(heading.match(/aria-hidden="true"/g)?.length).toBeGreaterThanOrEqual(3)
  })

  it('leads with the parallel-agents headline instead of generic taglines', () => {
    const copy = getHomepageInteractiveCopy('en-US')
    const markup = renderToStaticMarkup(<HeroSection locale="en-US" copy={copy.hero} wallCopy={copy.commandWall} />)

    expect(markup).toContain('Run several agents in parallel. You direct, you accept')
    expect(markup).toContain('run many sessions in parallel')
    expect(markup).not.toContain('OpenSpec')
    expect(markup).not.toContain('Not globally unique')
  })

  it('shows the pitch in words and draws the four steps as a live HTML infographic', () => {
    const copy = getHomepageInteractiveCopy('en-US')
    const markup = renderToStaticMarkup(<HeroSection locale="en-US" copy={copy.hero} wallCopy={copy.commandWall} />)

    expect(markup).not.toContain('data-has-visual')
    expect(markup).toContain('data-hero-infographic')
    expect(markup).toContain(`aria-label="${copy.hero.infographic.alt}"`)
    expect(markup).not.toContain('<picture>')
    expect(markup).not.toContain('<img')
    expect(markup).toContain('Run several agents in parallel. You direct, you accept')
    for (const stage of copy.hero.infographic.stages) {
      expect(markup).toContain(`>${stage.title}</h2>`)
      expect(markup).toContain(stage.caption)
    }
    expect(copy.hero.infographic.stages.map((stage) => stage.key)).toEqual(['understand', 'scope', 'execute', 'keep'])
  })

  it('lists every supported Agent CLI in the infographic without stating a count', () => {
    const copy = getHomepageInteractiveCopy('en-US')
    const markup = renderToStaticMarkup(<HeroSection locale="en-US" copy={copy.hero} wallCopy={copy.commandWall} />)

    for (const cli of SUPPORTED_AGENT_CLIS) {
      expect(markup).toContain(cli.name)
    }
    expect(markup).toContain(copy.hero.infographic.agentsLabel)
    expect(markup).not.toMatch(/\b1[0-9]\s+(Agent|agent|CLI)/)
  })

  it('renders localized infographic text for every locale', () => {
    for (const locale of ['zh-CN', 'ja-JP', 'ru-RU'] as const) {
      const copy = getHomepageInteractiveCopy(locale)
      const markup = renderToStaticMarkup(<HeroSection locale={locale} copy={copy.hero} wallCopy={copy.commandWall} />)
      expect(markup).toContain(copy.hero.infographic.stages[0].title)
      expect(markup).toContain(copy.hero.infographic.agentsLabel)
    }
  })

  it('keeps the command wall above the product video and leaves the agent entry to the compare arena', () => {
    const copy = getHomepageInteractiveCopy('en-US')
    const markup = renderToStaticMarkup(
      <HeroSection
        locale="en-US"
        copy={copy.hero}
        wallCopy={copy.commandWall}
        productOverviewVideo={{
          copy: { title: 'Hagicode video' },
          featuredVideos,
        }}
      />,
    )

    expect(markup.indexOf('data-command-wall')).toBeLessThan(markup.indexOf('data-video-placement="hero"'))
    expect(markup).not.toContain('-vs-hagicode/')
    expect(markup).toContain('YouTube player: Hagicode YouTube')
    expect(markup).not.toContain('Open on YouTube')
    expect(markup).not.toContain('Open on Bilibili')
  })

  it('renders the command wall in the hero stage: six sessions, two waiting for an answer', () => {
    const copy = getHomepageInteractiveCopy('en-US')
    const markup = renderToStaticMarkup(<HeroSection locale="en-US" copy={copy.hero} wallCopy={copy.commandWall} />)

    expect(markup).toContain('Six sessions, one wall')
    expect(markup).toContain('Illustrative example')
    expect(markup.match(/data-tile="/g)).toHaveLength(6)
    expect(markup.match(/data-state="ask"/g)?.length).toBeGreaterThanOrEqual(2)
    expect(markup).toContain('Round each line')
    expect(markup).toContain('Follow the system')
    expect(markup).not.toContain('Many agents, every stage, always running')
    expect(markup).not.toContain('Archive feeds the next proposal')
    expect(markup).not.toContain('10x Parallel Management Efficiency')
  })
})
