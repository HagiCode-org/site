/**
 * The brand film in the hero. The server renders the poster inside a link to the watch page, so it shows first and
 * still works without scripts. In the browser it plays muted while on screen, unless the visitor asked for less
 * motion or less data; then only a click starts it. Narrow screens play the portrait cut.
 */
import { useEffect, useRef, useState } from 'react'
import { Play, RotateCcw, Volume2, VolumeX } from 'lucide-react'
import { gaEventAttributes } from '@hagicode/hagilight-core/analytics-events'
import { AV1_TYPE, formatDuration, H264_TYPE, PORTRAIT_QUERY, type SeriesVideo } from '@/data/series-media'
import { installSingleVideoPlayback, prefersStillPoster } from '@/scripts/site-video'
import { BRAND_FILM_REPLAY_EVENT } from './brand-film-event'
import styles from './BrandFilm.module.css'

export interface BrandFilmCopy {
  title: string
  play: string
  soundOn: string
  soundOff: string
  replay: string
  caption: string
}

export interface BrandFilmProps {
  video: SeriesVideo
  copy: BrandFilmCopy
}

const ga = (label: string) => gaEventAttributes({ category: 'navigation', label, location: 'home_hero' })

export default function BrandFilm({ video, copy }: BrandFilmProps) {
  const frameRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [orientation, setOrientation] = useState<'landscape' | 'portrait'>('landscape')
  const [started, setStarted] = useState(false)
  const [muted, setMuted] = useState(true)
  // Set by a click that happens before the <video> exists.
  const wantSound = useRef(false)
  const files = video[orientation]

  const play = () => videoRef.current?.play()?.catch(() => undefined)

  const playWithSound = (fromStart: boolean) => {
    const element = videoRef.current
    wantSound.current = true
    setMuted(false)
    if (!element) {
      setStarted(true)
      return
    }
    element.muted = false
    if (fromStart || element.ended) element.currentTime = 0
    void play()
  }

  const toggleSound = () => {
    const element = videoRef.current
    if (element && !element.muted) {
      element.muted = true
      setMuted(true)
      return
    }
    playWithSound(false)
  }

  useEffect(() => {
    installSingleVideoPlayback()
    const portrait = window.matchMedia?.(PORTRAIT_QUERY)
    if (!portrait) return
    const sync = () => setOrientation(portrait.matches ? 'portrait' : 'landscape')
    sync()
    portrait.addEventListener('change', sync)
    return () => portrait.removeEventListener('change', sync)
  }, [])

  // Muted autoplay follows the viewport: start when the frame is on screen, pause when it leaves.
  useEffect(() => {
    const frame = frameRef.current
    if (!frame || typeof IntersectionObserver !== 'function' || prefersStillPoster()) return
    let pausedByScroll = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        const element = videoRef.current
        const othersPlaying = Array.from(document.querySelectorAll('video')).some((other) => other !== element && !other.paused)
        if (entry.isIntersecting) {
          if (!element) {
            if (!othersPlaying) setStarted(true)
          } else if (pausedByScroll && !othersPlaying) {
            pausedByScroll = false
            void element.play()?.catch(() => undefined)
          }
        } else if (element && !element.paused && element.muted) {
          pausedByScroll = true
          element.pause()
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(frame)
    return () => observer.disconnect()
  }, [])

  // React does not reflect `muted` as an attribute, so it is set on the element before playing.
  useEffect(() => {
    const element = videoRef.current
    if (!started || !element) return
    element.muted = !wantSound.current
    void play()
  }, [started, orientation])

  useEffect(() => {
    const replay = () => {
      frameRef.current?.scrollIntoView({ block: 'center', behavior: prefersStillPoster() ? 'auto' : 'smooth' })
      playWithSound(true)
    }
    window.addEventListener(BRAND_FILM_REPLAY_EVENT, replay)
    return () => window.removeEventListener(BRAND_FILM_REPLAY_EVENT, replay)
  }, [])

  return (
    <section className={styles.brandFilm} aria-label={copy.title} data-brand-film>
      {/* The buttons come first so they are on the first screen with the top of the film. */}
      <div className={styles.bar}>
        <button type="button" className={styles.soundButton} onClick={toggleSound} {...(muted ? ga('brandFilmSound') : {})}>
          {muted ? <Volume2 size={20} aria-hidden="true" /> : <VolumeX size={20} aria-hidden="true" />}
          {muted ? copy.soundOn : copy.soundOff}
        </button>
        <button type="button" className={styles.replayButton} onClick={() => playWithSound(true)} {...ga('brandFilmReplay')}>
          <RotateCcw size={18} aria-hidden="true" />
          {copy.replay}
        </button>
        <span className={styles.caption}>
          {copy.caption.replace('{duration}', formatDuration(video.duration))}
        </span>
      </div>

      <div ref={frameRef} className={styles.frame}>
        {started ? (
          <video key={orientation} ref={videoRef} className={styles.media} controls muted={muted} playsInline preload="auto" poster={files.poster} aria-label={video.title}>
            <source src={files.av1} type={AV1_TYPE} />
            <source src={files.h264} type={H264_TYPE} />
          </video>
        ) : (
          <a
            className={styles.posterLink}
            href={video.watchUrl}
            aria-label={`${copy.play}: ${video.title}`}
            onClick={(event) => {
              if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
              event.preventDefault()
              playWithSound(true)
            }}
            {...ga('brandFilmPlay')}
          >
            <picture>
              <source media={PORTRAIT_QUERY} srcSet={video.portrait.poster} />
              <img className={styles.media} src={video.landscape.poster} alt="" width={1920} height={1080} decoding="async" />
            </picture>
            <span className={styles.playBadge} aria-hidden="true">
              <Play size={30} fill="currentColor" />
            </span>
          </a>
        )}
      </div>
    </section>
  )
}
