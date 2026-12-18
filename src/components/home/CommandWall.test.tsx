import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vite-plus/test'

import { getHeroCommandWallCopy } from '@/lib/homepage-runtime-copy'
import CommandWall from './CommandWall'

const render = (locale: 'en-US' | 'zh-CN' | 'de-DE') => renderToStaticMarkup(<CommandWall copy={getHeroCommandWallCopy(locale)} />)

describe('CommandWall', () => {
  it('first paint is the whole figure: six tiles, two waiting and four running', () => {
    const html = render('en-US')

    expect(html.match(/data-tile="/g)).toHaveLength(6)
    expect(html.match(/<g[^>]*data-state="ask"/g)).toHaveLength(2)
    expect(html.match(/<g[^>]*data-state="run"/g)).toHaveLength(4)
    expect(html).toMatch(/data-count="ask"[^>]*><span[^>]*>2<\/span>/)
    expect(html).toMatch(/data-count="run"[^>]*><span[^>]*>4<\/span>/)
  })

  it('is a figure to look at, not text to read: no prose, no controls, and one accessible name', () => {
    const html = render('en-US')

    expect(html).not.toContain('<button')
    expect(html).not.toMatch(/<p[ >]/)
    expect(html).not.toContain('Round each line')
    expect(html).not.toContain('Illustrative')
    expect(html).toMatch(/<figure[^>]*role="img"[^>]*aria-label="Six sessions, one wall: Running \/ Needs you"/)
    expect(html).toMatch(/<svg[^>]*aria-hidden="true"/)
  })

  it('never relies on colour alone: the counters name both states in words', () => {
    const html = render('en-US')

    expect(html).toContain('Needs you')
    expect(html).toContain('Running')
  })

  it('renders localized copy outside the base locale', () => {
    expect(render('zh-CN')).toContain('六个会话，一块墙')
    expect(render('de-DE')).toContain('Sechs Sitzungen, eine Wand')
    expect(render('de-DE')).not.toContain('Six sessions, one wall')
  })
})
