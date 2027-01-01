import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vite-plus/test'

import { getHomepageInteractiveCopy } from '@/lib/homepage-runtime-copy'
import { SUPPORTED_AGENT_CLIS } from '@/lib/supported-agent-clis'
import HeroSection from './HeroSection'


describe('HeroSection', () => {
  it('has no Steam button and leads with the Microsoft Store badge', () => {
    const copy = getHomepageInteractiveCopy('en-US')
    const markup = renderToStaticMarkup(<HeroSection locale="en-US" copy={copy.hero} />)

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
    const markup = renderToStaticMarkup(<HeroSection locale="en-US" copy={copy.hero} />)
    const heading = markup.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? ''
    const readable = heading.replace(/<span[^>]*aria-hidden="true"[^>]*>(?:<span[^>]*><\/span>)*<\/span>/g, '').replace(/<[^>]+>/g, '')

    expect(readable).toBe('Hagicode')
    expect(heading).toContain('data-run="intro"')
    expect(heading.match(/aria-hidden="true"/g)?.length).toBeGreaterThanOrEqual(3)
  })

  it('leads with the parallel-agents headline instead of generic taglines', () => {
    const copy = getHomepageInteractiveCopy('en-US')
    const markup = renderToStaticMarkup(<HeroSection locale="en-US" copy={copy.hero} />)

    expect(markup).toContain('Run several agents in parallel. You direct, you accept')
    expect(markup).toContain('run many sessions in parallel')
    expect(markup).not.toContain('OpenSpec')
    expect(markup).not.toContain('Not globally unique')
  })

  it('shows the pitch in words and draws the four steps as a live HTML infographic', () => {
    const copy = getHomepageInteractiveCopy('en-US')
    const markup = renderToStaticMarkup(<HeroSection locale="en-US" copy={copy.hero} />)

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
    const markup = renderToStaticMarkup(<HeroSection locale="en-US" copy={copy.hero} />)

    for (const cli of SUPPORTED_AGENT_CLIS) {
      expect(markup).toContain(cli.name)
    }
    expect(markup).toContain(copy.hero.infographic.agentsLabel)
    expect(markup).not.toMatch(/\b1[0-9]\s+(Agent|agent|CLI)/)
  })

  it('renders localized infographic text for every locale', () => {
    for (const locale of ['zh-CN', 'ja-JP', 'ru-RU'] as const) {
      const copy = getHomepageInteractiveCopy(locale)
      const markup = renderToStaticMarkup(<HeroSection locale={locale} copy={copy.hero} />)
      expect(markup).toContain(copy.hero.infographic.stages[0].title)
      expect(markup).toContain(copy.hero.infographic.agentsLabel)
    }
  })

  it('shows the full introduction in the hero stage, playable without scripts and never autoplaying', () => {
    const copy = getHomepageInteractiveCopy('en-US')
    const files = (name: string) => ({ av1: `/${name}.mp4`, h264: `/${name}.h264.mp4`, poster: `/${name}.webp` })
    const overviewFilm = { title: 'Overview', landscape: files('wide'), portrait: files('tall') }
    const markup = renderToStaticMarkup(<HeroSection locale="en-US" copy={copy.hero} overviewFilm={overviewFilm} />)
    const video = markup.match(/<video[^>]*>/)?.[0] ?? ''
    const sources = markup.match(/<source[^>]*>/g) ?? []

    expect(video).toContain('poster="/wide.webp"')
    expect(video).toContain('controls')
    expect(video).not.toContain('autoplay')
    expect(sources.map((source) => source.match(/src="([^"]+)"/)?.[1])).toEqual(['/tall.mp4', '/tall.h264.mp4', '/wide.mp4', '/wide.h264.mp4'])
    expect(sources.map((source) => source.includes('media="(max-width: 767px)"'))).toEqual([true, true, false, false])
  })
})
