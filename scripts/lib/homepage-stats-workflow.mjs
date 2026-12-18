import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

export const HOMEPAGE_STATS_OUTPUT_PATH = 'src/data/homepage-stats.json'
export const RELEASES_API_URL = 'https://api.github.com/repos/HagiCode-org/releases/releases?per_page=30'
export const DOCKER_HUB_API_URL = 'https://hub.docker.com/v2/repositories/newbe36524/hagicode/'
export const RECENT_RELEASE_LIMIT = 3
export const CADENCE_WINDOW_DAYS = 30

const DAY_MS = 24 * 60 * 60 * 1000

/**
 * Reduce the GitHub Releases payload to what the homepage shows: the newest stable releases and how many
 * stable releases landed inside the cadence window. Drafts and pre-releases never count as "shipped".
 */
export function summarizeReleases(releases, now = new Date()) {
  const stable = releases
    .filter((release) => release && !release.draft && !release.prerelease && release.tag_name && release.published_at)
    .sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at))

  if (stable.length === 0) {
    throw new Error('Homepage stats: no stable release found')
  }

  const windowStart = now.getTime() - CADENCE_WINDOW_DAYS * DAY_MS

  return {
    recent: stable.slice(0, RECENT_RELEASE_LIMIT).map((release) => ({
      tag: String(release.tag_name),
      publishedAt: new Date(release.published_at).toISOString(),
    })),
    countInWindow: stable.filter((release) => Date.parse(release.published_at) >= windowStart).length,
    windowDays: CADENCE_WINDOW_DAYS,
  }
}

export function readPullCount(repository) {
  const count = repository?.pull_count
  if (!Number.isInteger(count) || count <= 0) {
    throw new Error('Homepage stats: Docker Hub pull_count is missing')
  }
  return count
}

async function fetchJson(url, fetchImpl) {
  const headers = { Accept: 'application/json', 'User-Agent': 'hagicode-site-build' }
  if (url.startsWith('https://api.github.com/') && process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  }
  const response = await fetchImpl(url, { headers, signal: AbortSignal.timeout(15000) })
  if (!response.ok) {
    throw new Error(`Homepage stats: ${url} responded ${response.status}`)
  }
  return response.json()
}

export function resolveHomepageStatsOutputPath(cwd = process.cwd()) {
  return path.resolve(cwd, HOMEPAGE_STATS_OUTPUT_PATH)
}

/**
 * Refresh `src/data/homepage-stats.json`. Every figure comes from a public source; when a source cannot be
 * reached the committed snapshot stays in place, so an offline build still renders real (older) numbers
 * and never an invented one.
 */
export async function updateHomepageStats({ outputPath = resolveHomepageStatsOutputPath(), fetchImpl = fetch, now = new Date() } = {}) {
  const [releases, repository] = await Promise.all([fetchJson(RELEASES_API_URL, fetchImpl), fetchJson(DOCKER_HUB_API_URL, fetchImpl)])

  const payload = {
    updatedAt: now.toISOString(),
    releases: summarizeReleases(releases, now),
    containerPulls: readPullCount(repository),
  }

  await mkdir(path.dirname(outputPath), { recursive: true })
  await writeFile(outputPath, `${JSON.stringify(payload, null, 2)}\n`)
  return { outputPath, payload }
}

export async function readExistingHomepageStats(outputPath = resolveHomepageStatsOutputPath()) {
  try {
    return JSON.parse(await readFile(outputPath, 'utf8'))
  } catch {
    return null
  }
}
