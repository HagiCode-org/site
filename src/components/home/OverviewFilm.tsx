/**
 * The full product introduction in the hero. A plain video element, so it plays without scripts; it never starts by
 * itself. Narrow screens play the portrait cut: the `media` attribute picks the file without scripts, and the poster,
 * which has no such attribute, follows in the browser.
 */
import { useEffect, useState } from 'react'
import { AV1_TYPE, H264_TYPE, PORTRAIT_QUERY, type VideoFiles } from '@/data/series-media'
import { installSingleVideoPlayback } from '@/scripts/site-video'
import styles from './OverviewFilm.module.css'

export interface OverviewFilmProps {
  title: string
  landscape: VideoFiles
  portrait: VideoFiles
}

export default function OverviewFilm({ title, landscape, portrait }: OverviewFilmProps) {
  const [poster, setPoster] = useState(landscape.poster)

  useEffect(() => {
    installSingleVideoPlayback()
    const narrow = window.matchMedia?.(PORTRAIT_QUERY)
    if (!narrow) return
    const sync = () => setPoster(narrow.matches ? portrait.poster : landscape.poster)
    sync()
    narrow.addEventListener('change', sync)
    return () => narrow.removeEventListener('change', sync)
  }, [landscape.poster, portrait.poster])

  return (
    <section id="overview-film" className={styles.overviewFilm} aria-label={title}>
      <video className={styles.media} poster={poster} controls playsInline preload="metadata" width={1920} height={1080} aria-label={title}>
        <source media={PORTRAIT_QUERY} src={portrait.av1} type={AV1_TYPE} />
        <source media={PORTRAIT_QUERY} src={portrait.h264} type={H264_TYPE} />
        <source src={landscape.av1} type={AV1_TYPE} />
        <source src={landscape.h264} type={H264_TYPE} />
      </video>
    </section>
  )
}
