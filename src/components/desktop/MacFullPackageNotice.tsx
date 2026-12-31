/**
 * MacFullPackageNotice - macOS full package block on the Desktop page.
 * Renders nothing until the mac index lists a stable release with DMG files.
 * Reuses the hero note frame (`hero-runtime-note`) and the desktop source labels.
 */
import { useEffect, useState } from 'react'
import { FEATURE_MAC_DOWNLOAD_ENABLED } from '@/config/features'
import { getTranslation } from '@/i18n/ui'
import { getDesktopDownloadEventName } from '@/lib/analytics/events'
import { trackEvent } from '@/lib/analytics/tracker'
import { getDownloadActionLabel, normalizeDownloadActions } from '@/lib/shared/desktop-utils'
import { fetchMacFullPackageRelease, type MacFullPackageArch, type MacFullPackageRelease } from '@/lib/shared/mac-full-package'
import { AssetType } from '@/lib/shared/types/desktop'
import styles from './MacFullPackageNotice.module.css'

interface MacFullPackageNoticeProps {
  locale: string
}

const ARCH_ASSET_TYPE: Record<MacFullPackageArch, AssetType> = {
  arm64: AssetType.MacOSApple,
  x64: AssetType.MacOSIntel,
}

const ARCH_LABEL_KEY: Record<MacFullPackageArch, string> = {
  arm64: 'desktopHero.assetTypes.macosApple',
  x64: 'desktopHero.assetTypes.macosIntel',
}

export default function MacFullPackageNotice({ locale }: MacFullPackageNoticeProps) {
  const [release, setRelease] = useState<MacFullPackageRelease | null>(null)

  useEffect(() => {
    if (!FEATURE_MAC_DOWNLOAD_ENABLED) {
      return
    }

    let cancelled = false
    void fetchMacFullPackageRelease().then((next) => {
      if (!cancelled) {
        setRelease(next)
      }
    })

    return () => {
      cancelled = true
    }
  }, [])

  if (!release) {
    return null
  }

  const { t } = getTranslation(locale)
  const label = t('desktop.fullPackage.label')
  const hasUnsignedFile = release.files.some((file) => file.unsigned)

  return (
    <aside className={`hero-runtime-note ${styles.root}`} aria-label={label} data-mac-full-package={release.version}>
      <span className="hero-runtime-note__label">{label}</span>
      <div className="hero-runtime-note__copy">
        <p className={styles.summary}>{t('desktop.fullPackage.summary', { version: release.version })}</p>
        <ul className={styles.list}>
          {release.files.map((file) => (
            <li key={file.asset.name} className={styles.row}>
              <span className={styles.arch}>{t(ARCH_LABEL_KEY[file.arch])}</span>
              <span className={styles.format}>{file.format.toUpperCase()}</span>
              {normalizeDownloadActions(file.asset)
                .filter((action) => action.kind !== 'torrent')
                .map((action) => (
                  <a
                    key={`${action.kind}:${action.url}`}
                    href={action.url}
                    download
                    onClick={() => {
                      trackEvent(getDesktopDownloadEventName(ARCH_ASSET_TYPE[file.arch]), {
                        source: `desktop-full-package-${file.arch}-${file.format}-${action.kind}`,
                        url: action.url,
                      })
                    }}
                  >
                    {getDownloadActionLabel(action.kind, locale)}
                  </a>
                ))}
            </li>
          ))}
        </ul>
        {hasUnsignedFile && <p className={styles.note}>{t('desktop.fullPackage.unsignedNote')}</p>}
      </div>
    </aside>
  )
}
