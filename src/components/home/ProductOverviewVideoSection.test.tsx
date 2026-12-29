import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vite-plus/test'

import { getProductOverviewVideo } from '@/data/product-videos'
import ProductOverviewVideoSection from './ProductOverviewVideoSection'

describe('ProductOverviewVideoSection', () => {
  const render = (locale: string) => renderToStaticMarkup(<ProductOverviewVideoSection locale={locale} copy={{ title: 'HagiCode video' }} />)

  it('embeds Bilibili on the Simplified Chinese page', () => {
    const markup = render('zh-CN')

    expect(markup).toContain('player.bilibili.com/player.html?bvid=BV1z4oWB3EpY')
    expect(markup).toContain('autoplay=1&amp;muted=1')
    expect(markup).not.toContain('<video')
    expect(markup).not.toContain('video.hagicode.com')
  })

  it.each([
    ['zh-Hant', 'zh'],
    ['en-US', 'en'],
    ['ja-JP', 'en'],
  ])('plays the %s page our own %s video, AV1 before H.264, muted and autoplaying', (locale, language) => {
    const video = getProductOverviewVideo(locale)!
    const markup = render(locale)

    expect(video.h264).toContain(`.${language}.`)
    expect(markup).toContain('preload="none"')
    expect(markup).toContain(`poster="${video.poster}"`)
    expect(markup.indexOf(video.av1)).toBeGreaterThan(-1)
    expect(markup.indexOf(video.av1)).toBeLessThan(markup.indexOf(video.h264))
    expect(markup).not.toContain('<iframe')
    expect(markup).toContain('autoPlay=""')
    expect(markup).toContain('muted=""')
  })
})
