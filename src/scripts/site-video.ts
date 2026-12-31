/**
 * Playback shared by every video on the homepage: one video plays at a time, and links that carry video files turn
 * into a player in place. Without this script those links open the watch page on the gallery.
 */
import { AV1_TYPE, H264_TYPE, PORTRAIT_QUERY } from '@/data/series-media'

/** Pauses every other video when one starts. `play` does not bubble, so it is caught in the capture phase. */
export function installSingleVideoPlayback(doc: Document = document): void {
  const marked = doc as Document & { __hagiSingleVideo?: boolean }
  if (marked.__hagiSingleVideo) return
  marked.__hagiSingleVideo = true
  doc.addEventListener(
    'play',
    (event) => {
      doc.querySelectorAll('video').forEach((video) => {
        if (video !== event.target && !video.paused) video.pause()
      })
    },
    true,
  )
}

/** True when the visitor asked for less motion or less data: show posters and wait for a click. */
export function prefersStillPoster(view: Window = window): boolean {
  const connection = (view.navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  return connection?.saveData === true || view.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true
}

/** Builds a player with sound from the `data-{landscape|portrait}-{av1|h264|poster}` attributes of a link. */
export function createPlayer(link: HTMLElement, doc: Document = document): HTMLVideoElement {
  const portrait = doc.defaultView?.matchMedia?.(PORTRAIT_QUERY).matches === true
  const orientation = portrait ? 'portrait' : 'landscape'
  const video = doc.createElement('video')
  video.controls = true
  video.playsInline = true
  video.autoplay = true
  video.tabIndex = 0
  video.dataset.orientation = orientation
  video.poster = link.getAttribute(`data-${orientation}-poster`) ?? ''
  video.setAttribute('aria-label', link.getAttribute('data-video-title') ?? '')
  for (const [codec, type] of [
    ['av1', AV1_TYPE],
    ['h264', H264_TYPE],
  ]) {
    const source = doc.createElement('source')
    source.src = link.getAttribute(`data-${orientation}-${codec}`) ?? ''
    source.type = type
    video.append(source)
  }
  return video
}

function start(video: HTMLVideoElement): void {
  video.focus({ preventScroll: true })
  // A rejected play() leaves the native controls, which are enough to start it by hand.
  video.play()?.catch(() => undefined)
}

/** Left click without modifiers; anything else keeps the link's own behaviour (new tab, download). */
function isPlainClick(event: MouseEvent): boolean {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
}

/** A `[data-video-inline]` link is replaced by the player in its own box. */
function playInline(link: HTMLElement): void {
  const video = createPlayer(link)
  link.closest<HTMLElement>('[data-video-frame]')?.setAttribute('data-playing', video.dataset.orientation!)
  link.replaceWith(video)
  start(video)
}

/** A `[data-episode]` link loads that episode into the stage of its section and plays it. */
function playOnStage(link: HTMLElement): void {
  const section = link.closest<HTMLElement>('[data-video-stage-root]')
  const screen = section?.querySelector<HTMLElement>('[data-video-screen]')
  if (!section || !screen) return
  const id = link.getAttribute('data-episode')

  const video = createPlayer(link)
  screen.setAttribute('data-playing', video.dataset.orientation!)
  screen.replaceChildren(video)
  section.querySelectorAll<HTMLElement>('[data-episode-detail]').forEach((detail) => {
    detail.hidden = detail.getAttribute('data-episode-detail') !== id
  })
  section.querySelectorAll<HTMLElement>('[data-episode-item]').forEach((item) => {
    if (item.getAttribute('data-episode') === id) item.setAttribute('aria-current', 'true')
    else item.removeAttribute('aria-current')
  })
  if (link.hasAttribute('data-episode-item') && window.matchMedia?.('(max-width: 1023px)').matches) {
    screen.scrollIntoView({ block: 'nearest', behavior: prefersStillPoster() ? 'auto' : 'smooth' })
  }
  start(video)
}

export function installVideoLinks(doc: Document = document): void {
  installSingleVideoPlayback(doc)
  doc.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest?.<HTMLElement>('[data-video-inline], [data-episode]')
    if (!link || !isPlainClick(event)) return
    event.preventDefault()
    if (link.hasAttribute('data-episode')) playOnStage(link)
    else playInline(link)
  })
}
