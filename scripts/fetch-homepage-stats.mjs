import { readExistingHomepageStats, updateHomepageStats } from './lib/homepage-stats-workflow.mjs'

async function main() {
  try {
    const { outputPath, payload } = await updateHomepageStats()
    console.log(`Homepage stats updated: ${payload.releases.recent[0].tag}, ${payload.releases.countInWindow} releases in ${payload.releases.windowDays} days, ${payload.containerPulls} pulls`)
    console.log(`Output: ${outputPath}`)
  } catch (error) {
    const existing = await readExistingHomepageStats()
    if (!existing) {
      console.error(error instanceof Error ? error.message : error)
      process.exitCode = 1
      return
    }
    console.warn(`Homepage stats not refreshed (${error instanceof Error ? error.message : error}); keeping the snapshot from ${existing.updatedAt}`)
  }
}

main()
