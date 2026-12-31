/**
 * macOS full package: HagiCode Desktop with the Server and Turbo Engine already inside.
 *
 * Built by HagiCode-org/mac_packer and listed in its own index, which uses the same
 * schema as the desktop index (see desktop-utils.ts). The index may be empty or missing;
 * every failure resolves to null so the desktop page renders nothing extra.
 */

import type { DesktopAsset, DesktopIndexResponse } from './types/desktop'
import { normalizeDesktopIndexPayload } from './desktop-utils'

export const MAC_FULL_PACKAGE_INDEX_JSON_URL = 'https://index.hagicode.com/mac/index.json'

const FETCH_TIMEOUT_MS = 10000
const PACKAGE_NAME_PATTERN = /-osx-(arm64|x64)(-unsigned)?\.(dmg|zip)$/i
const ARCH_ORDER: Record<MacFullPackageArch, number> = { arm64: 0, x64: 1 }
const FORMAT_ORDER: Record<MacFullPackageFormat, number> = { dmg: 0, zip: 1 }

export type MacFullPackageArch = 'arm64' | 'x64'
export type MacFullPackageFormat = 'dmg' | 'zip'

export interface MacFullPackageFile {
  arch: MacFullPackageArch
  format: MacFullPackageFormat
  asset: DesktopAsset
  /** True when the file name ends in "-unsigned" (not yet signed or notarized by Apple). */
  unsigned: boolean
}

export interface MacFullPackageRelease {
  version: string
  files: MacFullPackageFile[]
}

export function isUnsignedPackageName(name: string): boolean {
  return /-unsigned\.[^.]+$/i.test(name)
}

/**
 * Picks the stable release from a mac index and keeps its DMG and ZIP files per architecture.
 * Returns null when there is no stable version or no DMG file.
 */
export function selectMacFullPackageRelease(data: DesktopIndexResponse): MacFullPackageRelease | null {
  const latestStable = data.channels?.stable?.latest
  if (!latestStable) {
    return null
  }

  const version = data.versions.find((entry) => entry.version === latestStable)
  if (!version) {
    return null
  }

  const files: MacFullPackageFile[] = []
  for (const asset of version.assets) {
    const match = PACKAGE_NAME_PATTERN.exec(asset.name)
    if (!match) {
      continue
    }

    files.push({
      arch: (match[1] ?? '').toLowerCase() as MacFullPackageArch,
      format: (match[3] ?? '').toLowerCase() as MacFullPackageFormat,
      asset,
      unsigned: isUnsignedPackageName(asset.name),
    })
  }

  if (!files.some((file) => file.format === 'dmg')) {
    return null
  }

  files.sort((left, right) => ARCH_ORDER[left.arch] - ARCH_ORDER[right.arch] || FORMAT_ORDER[left.format] - FORMAT_ORDER[right.format])

  return { version: version.version, files }
}

/**
 * Loads the mac index and selects its stable release. Any failure (404, timeout, malformed
 * payload, no stable release) resolves to null.
 */
export async function fetchMacFullPackageRelease(url = MAC_FULL_PACKAGE_INDEX_JSON_URL, fetchImpl: typeof fetch = fetch): Promise<MacFullPackageRelease | null> {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS)

  try {
    const response = await fetchImpl(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    })

    if (!response.ok) {
      return null
    }

    return selectMacFullPackageRelease(normalizeDesktopIndexPayload(await response.json()))
  } catch {
    return null
  } finally {
    clearTimeout(timeoutId)
  }
}
