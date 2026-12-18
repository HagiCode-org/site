import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vite-plus/test'

import { getHeroCommandWallCopy } from '@/lib/homepage-runtime-copy'
import CommandWall from './CommandWall'

const render = (locale: 'en-US' | 'zh-CN' | 'de-DE') => renderToStaticMarkup(<CommandWall copy={getHeroCommandWallCopy(locale)} />)

describe('CommandWall', () => {
  it('starts with two sessions waiting and four running, as buttons a keyboard can reach', () => {
    const html = render('en-US')

    expect(html.match(/data-tile="/g)).toHaveLength(6)
    expect(html.match(/<li[^>]*data-state="ask"/g)).toHaveLength(2)
    expect(html.match(/<li[^>]*data-state="run"/g)).toHaveLength(4)
    expect(html.match(/<button type="button"/g)).toHaveLength(4)
    expect(html).toMatch(/data-count="ask"[^>]*><span[^>]*>2<\/span>/)
    expect(html).toMatch(/data-count="run"[^>]*><span[^>]*>4<\/span>/)
  })

  it('never relies on colour alone: every tile names its state in words', () => {
    const html = render('en-US')

    expect(html.match(/Needs you/g)?.length).toBeGreaterThanOrEqual(3)
    expect(html.match(/Running/g)?.length).toBeGreaterThanOrEqual(5)
  })

  it('has no replay control until something is answered, and labels itself as illustrative', () => {
    const html = render('en-US')

    expect(html).not.toContain('Replay')
    expect(html).toContain('Illustrative example with made-up projects')
  })

  it('renders localized copy outside the base locale', () => {
    expect(render('zh-CN')).toContain('六个会话，一块墙')
    expect(render('de-DE')).toContain('Sechs Sitzungen, eine Wand')
    expect(render('de-DE')).not.toContain('Six sessions, one wall')
  })
})
