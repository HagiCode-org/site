/**
 * The homepage's product video: Simplified Chinese pages embed Bilibili, every other locale plays our own file
 * from the R2 bucket behind video.hagicode.com.
 * The URLs come from `out/web/<id>/web.json` of repos/video-go (`films/web_export.py`); a new export has new file names.
 */
export interface ProductVideo {
  av1: string
  h264: string
  poster: string
}

/** The codecs of the exported files. Safari skips the AV1 source when it cannot decode it. */
export const AV1_TYPE = 'video/mp4; codecs="av01.0.08M.10, mp4a.40.2"'
export const H264_TYPE = 'video/mp4; codecs="avc1.640028, mp4a.40.2"'

export const BILIBILI_OVERVIEW_ID = 'BV1z4oWB3EpY'

const OVERVIEW_BASE = 'https://video.hagicode.com/films/overview-intro/overview-intro'

const productOverviewVideos: Record<'zh' | 'en', ProductVideo> = {
  zh: {
    av1: `${OVERVIEW_BASE}.zh.30e18708.av1.mp4`,
    h264: `${OVERVIEW_BASE}.zh.09b9a661.h264.mp4`,
    poster: `${OVERVIEW_BASE}.zh.f456b58b.poster.avif`,
  },
  en: {
    av1: `${OVERVIEW_BASE}.en.7c2fb1d3.av1.mp4`,
    h264: `${OVERVIEW_BASE}.en.1cf61ae7.h264.mp4`,
    poster: `${OVERVIEW_BASE}.en.6bf88bf7.poster.avif`,
  },
}

/** The self-hosted file for a locale, or null where the page embeds Bilibili instead. */
export function getProductOverviewVideo(locale: string): ProductVideo | null {
  if (locale === 'zh-CN') return null
  return productOverviewVideos[locale.startsWith('zh') ? 'zh' : 'en']
}
