// @vitest-environment jsdom

import React, { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vite-plus/test'

import { stubMatchMedia } from '@/lib/analytics/test-harness'
import { getHomepageShowcaseCopy } from '@/lib/homepage-section-copy'
import ShowcaseSection from './ShowcaseSection'
import type { ScreenshotId, ShowcaseImageSources } from './ShowcaseParts'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

const copy = getHomepageShowcaseCopy('en-US')

function sourcesFor(id: string): ShowcaseImageSources {
  const set = (theme: string, suffix = '') => ({ avif: `/${id}-${theme}${suffix}.avif`, src: `/${id}-${theme}${suffix}.avif` })
  return {
    dark: set('dark'),
    light: set('light'),
    width: 1920,
    height: 1080,
    thumb: { dark: set('dark', '-t'), light: set('light', '-t') },
  }
}

const images = Object.fromEntries(copy.screenshots.map((shot) => [shot.id, sourcesFor(shot.id)])) as Record<ScreenshotId, ShowcaseImageSources>

let root: Root | null = null
let container: HTMLDivElement | null = null

async function mount() {
  container = document.createElement('div')
  document.body.append(container)
  root = createRoot(container)
  await act(async () => {
    root?.render(<ShowcaseSection copy={copy} images={images} />)
  })
  return container
}

const entries = () => [...(container as HTMLDivElement).querySelectorAll<HTMLLIElement>('ol > li')]
const shotButtons = () => [...(container as HTMLDivElement).querySelectorAll<HTMLButtonElement>('ol button')]

describe('homepage showcase', () => {
  beforeAll(() => {
    stubMatchMedia()
    Object.defineProperty(Element.prototype, 'animate', {
      configurable: true,
      value: () => ({ finished: Promise.resolve() }),
    })
    Object.defineProperty(Element.prototype, 'scrollIntoView', {
      configurable: true,
      value: () => undefined,
    })
    Object.defineProperty(HTMLDialogElement.prototype, 'showModal', {
      configurable: true,
      value(this: HTMLDialogElement) {
        this.setAttribute('open', '')
      },
    })
    Object.defineProperty(HTMLDialogElement.prototype, 'close', {
      configurable: true,
      value(this: HTMLDialogElement) {
        this.removeAttribute('open')
      },
    })
  })

  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(async () => {
    await act(async () => root?.unmount())
    container?.remove()
    root = null
    container = null
    vi.useRealTimers()
  })

  it('stacks every screenshot vertically, each with its own title and description, in order', async () => {
    await mount()

    expect(entries()).toHaveLength(copy.screenshots.length)
    expect(entries().map((entry) => entry.querySelector('h3')?.textContent)).toEqual(copy.screenshots.map((shot) => shot.title))
    expect(entries().map((entry) => entry.querySelector('p')?.textContent)).toEqual(copy.screenshots.map((shot) => shot.description))
    expect(document.querySelector('dialog')).toBeNull()
  })

  it('has no horizontal gallery controls left', async () => {
    await mount()

    expect((container as HTMLDivElement).querySelector('[role="tablist"], [role="tab"], [role="tabpanel"]')).toBeNull()
    expect(shotButtons()).toHaveLength(copy.screenshots.length)
  })

  it('ships every capture in both themes and loads them lazily, so the hidden theme is never fetched', async () => {
    await mount()

    for (const entry of entries()) {
      const variants = [...entry.querySelectorAll<HTMLPictureElement>('picture')]
      expect(variants.map((picture) => picture.dataset.themeVariant)).toEqual(['dark', 'light'])
      expect([...entry.querySelectorAll('img')].every((img) => img.getAttribute('loading') === 'lazy')).toBe(true)
    }
    const first = entries()[0]
    expect(first.querySelector('picture[data-theme-variant="dark"] img')?.getAttribute('src')).toBe(`/${copy.screenshots[0].id}-dark.avif`)
    expect(first.querySelector('picture[data-theme-variant="light"] img')?.getAttribute('src')).toBe(`/${copy.screenshots[0].id}-light.avif`)
  })

  it('gives each capture a button that names its action and the capture', async () => {
    await mount()

    expect(shotButtons()[2].getAttribute('aria-label')).toBe(`${copy.controls.openFullscreen}${copy.screenshots[2].title}`)
  })

  it('opens the capture that was clicked in a modal dialog, steps through it and closes on Escape', async () => {
    await mount()

    await act(async () => shotButtons()[4].click())
    const dialog = document.querySelector('dialog') as HTMLDialogElement
    expect(dialog.hasAttribute('open')).toBe(true)
    expect(dialog.getAttribute('aria-label')).toBe(copy.screenshots[4].title)

    await act(async () => {
      dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }))
    })
    expect(dialog.getAttribute('aria-label')).toBe(copy.screenshots[5].title)

    await act(async () => {
      dialog.dispatchEvent(new Event('cancel', { bubbles: false, cancelable: true }))
      await vi.advanceTimersByTimeAsync(600)
    })
    expect(document.querySelector('dialog')).toBeNull()
  })
})
