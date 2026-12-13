import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vite-plus/test'

import { getHomepageInteractiveCopy } from '@/lib/homepage-runtime-copy'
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
    const markup = renderToStaticMarkup(<HeroSection locale="en-US" copy={copy.hero} workflowBoardCopy={copy.workflowBoard} />)

    expect(markup).toContain('data-windows-store-entry="site-home-hero"')
    expect(markup).toContain('<ms-store-badge')
    expect(markup).toContain('productid="9N3PM0N3SVDW"')
    expect(markup).toContain('language="en-us"')
    expect(markup).toContain('size="large"')
    expect(markup.indexOf('ms-store-badge')).toBeLessThan(markup.indexOf('Install Desktop App'))
    expect(markup).toContain('Recommended')
    expect(markup).not.toContain('data-steam-entry="site-home-hero"')
    expect(markup).not.toContain('>Steam<')
  })

  it('keeps the wordmark readable as one "Hagicode" heading with a decorative outline layer', () => {
    const copy = getHomepageInteractiveCopy('en-US')
    const markup = renderToStaticMarkup(<HeroSection locale="en-US" copy={copy.hero} workflowBoardCopy={copy.workflowBoard} />)
    const heading = markup.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? ''
    const readable = heading.replace(/<span[^>]*aria-hidden="true"[^>]*>(?:<span[^>]*><\/span>)*<\/span>/g, '').replace(/<[^>]+>/g, '')

    expect(readable).toBe('Hagicode')
    expect(heading).toContain('data-run="intro"')
    expect(heading.match(/aria-hidden="true"/g)?.length).toBeGreaterThanOrEqual(3)
  })

  it('leads with the understand-scope-execute headline instead of generic taglines', () => {
    const copy = getHomepageInteractiveCopy('en-US')
    const markup = renderToStaticMarkup(<HeroSection locale="en-US" copy={copy.hero} workflowBoardCopy={copy.workflowBoard} />)

    expect(markup).toContain('Understand the repo, set the scope, then execute changes you can trace')
    expect(markup).toContain('read-only sessions to understand')
    expect(markup).not.toContain('OpenSpec')
    expect(markup).not.toContain('Not globally unique')
  })

  it('draws the pitch as an infographic from 900px up and keeps the text in the DOM', () => {
    const copy = getHomepageInteractiveCopy('en-US')
    const infographic = { avif: '/hero.avif 1200w', webp: '/hero.webp 1200w', src: '/hero.webp', width: 1200, height: 692 }
    const markup = renderToStaticMarkup(<HeroSection locale="en-US" copy={copy.hero} workflowBoardCopy={copy.workflowBoard} infographic={infographic} />)

    expect(markup).toContain('data-has-visual="true"')
    expect(markup).toContain('media="(min-width: 900px)"')
    expect(markup).toContain(copy.hero.infographic.alt)
    expect(markup).toContain('Understand the repo, set the scope, then execute changes you can trace')
    expect(copy.hero.infographic.stages.map((stage) => stage.key)).toEqual(['understand', 'scope', 'execute', 'keep'])
  })

  it('has no infographic markup when none is passed', () => {
    const copy = getHomepageInteractiveCopy('en-US')
    const markup = renderToStaticMarkup(<HeroSection locale="en-US" copy={copy.hero} workflowBoardCopy={copy.workflowBoard} />)

    expect(markup).not.toContain('data-has-visual')
    expect(markup).not.toContain('<picture>')
  })

  it('keeps the product video above the workflow board and leaves the agent entry to the compare arena', () => {
    const copy = getHomepageInteractiveCopy('en-US')
    const markup = renderToStaticMarkup(
      <HeroSection
        locale="en-US"
        copy={copy.hero}
        workflowBoardCopy={copy.workflowBoard}
        productOverviewVideo={{
          copy: { title: 'Hagicode video' },
          featuredVideos,
        }}
      />,
    )

    expect(markup.indexOf('data-video-placement="hero"')).toBeLessThan(markup.indexOf('hero-workflow-title'))
    expect(markup).not.toContain('-vs-hagicode/')
    expect(markup).toContain('YouTube player: Hagicode YouTube')
    expect(markup).not.toContain('Open on YouTube')
    expect(markup).not.toContain('Open on Bilibili')
  })

  it('renders the agent lanes board in the hero stage', () => {
    const copy = getHomepageInteractiveCopy('en-US')
    const markup = renderToStaticMarkup(<HeroSection locale="en-US" copy={copy.hero} workflowBoardCopy={copy.workflowBoard} />)

    expect(markup).not.toContain('Smart')
    expect(markup).toContain('Many agents, every stage, always running')
    expect(markup).toContain('Illustrative run')
    expect(markup).toContain('Claude Code')
    expect(markup).toContain('Archive feeds the next proposal')
    expect(markup).not.toContain('10x Parallel Management Efficiency')
    expect(markup).not.toContain('Live Efficiency')
  })
})
