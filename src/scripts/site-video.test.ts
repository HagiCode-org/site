// @vitest-environment jsdom
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vite-plus/test'

import { BRAND_FILM_ID, getSeriesVideo, videoDataAttributes } from '@/data/series'
import { installVideoLinks, prefersStillPoster } from './site-video'

const video = getSeriesVideo(BRAND_FILM_ID, 'en-US')

const attributes = Object.entries(videoDataAttributes(video))
  .map(([name, value]) => `${name}="${value}"`)
  .join(' ')

function click(element: Element, init: MouseEventInit = {}) {
  const event = new MouseEvent('click', { bubbles: true, cancelable: true, ...init })
  element.dispatchEvent(event)
  return event
}

describe('site video', () => {
  beforeAll(() => {
    HTMLMediaElement.prototype.play = vi.fn(() => Promise.resolve())
    HTMLMediaElement.prototype.pause = vi.fn()
    window.matchMedia = ((query: string) => ({ matches: false, media: query })) as unknown as typeof window.matchMedia
    installVideoLinks()
  })

  beforeEach(() => {
    document.body.innerHTML = `
      <figure data-video-frame><a href="${video.watchUrl}" data-video-inline ${attributes}>watch</a></figure>
      <div data-video-stage-root>
        <div data-video-screen></div>
        <div data-episode-detail="a">A</div><div data-episode-detail="b" hidden>B</div>
        <a href="#" data-episode="b" data-episode-item ${attributes}>B</a>
      </div>`
  })

  it('turns an inline link into a player with sound, AV1 before H.264', () => {
    click(document.querySelector('[data-video-inline]')!)

    const player = document.querySelector<HTMLVideoElement>('figure video')!
    expect(player.muted).toBe(false)
    expect(Array.from(player.querySelectorAll('source'), (source) => source.src)).toEqual([video.landscape.av1, video.landscape.h264])
    expect(document.querySelector('figure a')).toBeNull()
  })

  it('leaves a modified click to the browser', () => {
    const link = document.querySelector('[data-video-inline]')!

    expect(click(link, { metaKey: true }).defaultPrevented).toBe(false)
    expect(document.querySelector('video')).toBeNull()
  })

  it('loads the chosen episode into the stage and shows its details', () => {
    click(document.querySelector('[data-episode]')!)

    expect(document.querySelectorAll('[data-video-screen] video')).toHaveLength(1)
    expect(document.querySelector<HTMLElement>('[data-episode-detail="a"]')!.hidden).toBe(true)
    expect(document.querySelector<HTMLElement>('[data-episode-detail="b"]')!.hidden).toBe(false)
    expect(document.querySelector('[data-episode-item]')!.getAttribute('aria-current')).toBe('true')
  })

  it('pauses the other videos when one starts', () => {
    click(document.querySelector('[data-video-inline]')!)
    click(document.querySelector('[data-episode]')!)
    const [first, second] = Array.from(document.querySelectorAll('video'))
    Object.defineProperty(first, 'paused', { configurable: true, value: false })
    const pause = vi.spyOn(first, 'pause')

    second.dispatchEvent(new Event('play'))

    expect(pause).toHaveBeenCalled()
  })

  it('keeps the poster for reduced motion and save-data visitors', () => {
    const view = (reduce: boolean, saveData: boolean) =>
      ({ navigator: { connection: { saveData } }, matchMedia: () => ({ matches: reduce }) }) as unknown as Window

    expect(prefersStillPoster(view(false, false))).toBe(false)
    expect(prefersStillPoster(view(true, false))).toBe(true)
    expect(prefersStillPoster(view(false, true))).toBe(true)
  })
})
