/** Types and player constants of the series videos. No data here, so browser bundles can import it. */
export interface VideoFiles {
  av1: string
  h264: string
  poster: string
}

export interface VideoText {
  title: string
  description: string
  /** Seconds. */
  duration: number
  landscape: VideoFiles
  portrait: VideoFiles
}

/** One video in the language of a page. */
export interface SeriesVideo extends VideoText {
  id: string
  episode?: number
  language: 'zh-CN' | 'en'
  watchUrl: string
}

/** The codecs of the exported files. Safari skips the AV1 source when it cannot decode it. */
export const AV1_TYPE = 'video/mp4; codecs="av01.0.08M.10, mp4a.40.2"'
export const H264_TYPE = 'video/mp4; codecs="avc1.640028, mp4a.40.2"'

/** Below this width the page plays the portrait cut. Matches the CSS breakpoints of the video frames. */
export const PORTRAIT_QUERY = '(max-width: 767px)'

export function formatDuration(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

/** The `data-*` attributes `src/scripts/site-video.ts` builds its player from. */
export function videoDataAttributes(video: SeriesVideo): Record<string, string> {
  return {
    'data-video-title': video.title,
    'data-landscape-av1': video.landscape.av1,
    'data-landscape-h264': video.landscape.h264,
    'data-landscape-poster': video.landscape.poster,
    'data-portrait-av1': video.portrait.av1,
    'data-portrait-h264': video.portrait.h264,
    'data-portrait-poster': video.portrait.poster,
  }
}
