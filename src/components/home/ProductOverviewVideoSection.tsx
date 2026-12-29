/**
 * ProductOverviewVideoSection 组件
 * 首页主产品介绍视频区块。简体中文嵌入 Bilibili;其他语言播放自托管的视频(繁体中文用中文版,
 * 其余用英文版),打开页面即静音自动播放。
 */
import VideoPlayer from './VideoPlayer'
import styles from './ProductOverviewVideoSection.module.css'
import { AV1_TYPE, BILIBILI_OVERVIEW_ID, H264_TYPE, getProductOverviewVideo } from '@/data/product-videos'
import type { HomepageVideoLocale } from './video-showcase-model'

interface ProductOverviewVideoCopy {
  title: string
}

interface ProductOverviewVideoSectionProps {
  locale: HomepageVideoLocale
  copy: ProductOverviewVideoCopy
  placement?: 'standalone' | 'hero'
}

export default function ProductOverviewVideoSection({ locale, copy, placement = 'standalone' }: ProductOverviewVideoSectionProps) {
  const video = getProductOverviewVideo(locale)

  return (
    <section
      className={`${styles.productOverviewVideo} ${placement === 'hero' ? styles.heroPlacement : ''}`}
      aria-labelledby="product-overview-video-title"
      data-video-placement={placement}
    >
      <div className={styles.container}>
        <h2 id="product-overview-video-title" className={styles.srOnly}>
          {copy.title}
        </h2>
        <div className={styles.videoShell}>
          {video ? (
            /* key: a <video> does not reload when only its <source> children change */
            <video key={video.h264} className={styles.video} controls autoPlay muted playsInline preload="none" poster={video.poster} width={1920} height={1080} aria-labelledby="product-overview-video-title">
              <source src={video.av1} type={AV1_TYPE} />
              <source src={video.h264} type={H264_TYPE} />
            </video>
          ) : (
            <VideoPlayer video={{ provider: 'bilibili', embedId: BILIBILI_OVERVIEW_ID, title: copy.title }} />
          )}
        </div>
      </div>
    </section>
  )
}
