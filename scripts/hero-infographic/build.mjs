#!/usr/bin/env node
// Builds the homepage hero infographic for every locale.
//
//   node scripts/hero-infographic/build.mjs [--locale zh-CN] [--html-only] [--out <dir>]
//
// Input : scripts/hero-infographic/template.html (dark-glass, 1200x692) and, per locale,
//         hero.infographic.* in src/i18n/locales/<locale>/home.yml plus src/lib/supported-agent-clis.ts.
// Output: src/assets/img/home/hero-infographic/<locale>.avif (2x), and <locale>.html beside it with --html-only
//         (use that to run the Epic Infographics preflight: check.mjs <html> --width 1200 --height 692).
//
// The page imports the AVIF as an Astro asset; HeroSection shows it from 900px up and keeps real text below that.
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { createRequire } from 'node:module'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const require = createRequire(join(ROOT, 'package.json'))
const yaml = require('js-yaml')
const sharp = require('sharp')
const { SUPPORTED_AGENT_CLIS } = await import(pathToFileURL(join(ROOT, 'src/lib/supported-agent-clis.ts')).href)

const LOCALES = ['en-US', 'zh-CN', 'zh-Hant', 'ja-JP', 'ko-KR', 'de-DE', 'fr-FR', 'es-ES', 'pt-BR', 'ru-RU']
const LANG = { 'en-US': 'en', 'zh-CN': 'zh-CN', 'zh-Hant': 'zh-TW', 'ja-JP': 'ja', 'ko-KR': 'ko', 'de-DE': 'de', 'fr-FR': 'fr', 'es-ES': 'es', 'pt-BR': 'pt-BR', 'ru-RU': 'ru' }
const CJK = { 'zh-CN': "'Noto Sans CJK SC'", 'zh-Hant': "'Noto Sans CJK TC'", 'ja-JP': "'Noto Sans CJK JP'", 'ko-KR': "'Noto Sans CJK KR'" }
// The five lanes drawn on the rail, in chart-slot order; the full list is the chip strip.
const LANE_KEYS = ['claude', 'codex', 'copilot', 'opencode', 'hermes']
const LANE_COLORS = ['#2B8CC4', '#BF7A20', '#12A379', '#8B6CF0', '#E05590']

const args = process.argv.slice(2)
const flag = (name) => args.includes(name)
const value = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined)
const only = value('--locale')
const outDir = resolve(value('--out') ?? join(ROOT, 'src/assets/img/home/hero-infographic'))
const htmlOnly = flag('--html-only')

const escapeHtml = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const template = readFileSync(join(ROOT, 'scripts/hero-infographic/template.html'), 'utf8')

function render(locale) {
  const home = yaml.load(readFileSync(join(ROOT, `src/i18n/locales/${locale}/home.yml`), 'utf8'))
  const info = home.hero.infographic
  const names = Object.fromEntries(SUPPORTED_AGENT_CLIS.map((cli) => [cli.key, cli.name]))
  const stages = ['understand', 'scope', 'execute', 'keep'].map((key) => info.stages[key])
  const chips = SUPPORTED_AGENT_CLIS.map((cli) => {
    const lane = LANE_KEYS.indexOf(cli.key)
    const color = lane >= 0 ? LANE_COLORS[lane] : '#3A4157'
    return `<span class="chip"><span class="dot" style="background:${color}"></span>${escapeHtml(cli.name)}</span>`
  }).join('')

  const fills = {
    lang: LANG[locale],
    cjk: CJK[locale] ?? "'Noto Sans'",
    sessions: info.sessions,
    agentsLabel: info.agentsLabel,
    chips,
    ...Object.fromEntries(LANE_KEYS.map((key, i) => [`lane${i}`, names[key]])),
    ...Object.fromEntries(stages.flatMap((stage, i) => [[`t${i}`, stage.title], [`c${i}`, stage.caption]])),
  }
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (!(key in fills)) throw new Error(`template placeholder {{${key}}} has no value (${locale})`)
    return key === 'chips' || key === 'cjk' ? fills[key] : escapeHtml(fills[key])
  })
}

mkdirSync(outDir, { recursive: true })
const targets = only ? [only] : LOCALES
if (!htmlOnly) {
  const { chromium } = require('playwright')
  const browser = await chromium.launch()
  try {
    for (const locale of targets) {
      const htmlPath = join(outDir, `.${locale}.html`)
      writeFileSync(htmlPath, render(locale))
      const page = await browser.newPage({ viewport: { width: 1200, height: 692 }, deviceScaleFactor: 2 })
      await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'networkidle' })
      await page.evaluate(() => document.fonts.ready)
      const png = await page.screenshot({ type: 'png', clip: { x: 0, y: 0, width: 1200, height: 692 } })
      await page.close()
      rmSync(htmlPath)
      const avif = await sharp(png).avif({ quality: 58, effort: 6 }).toBuffer()
      writeFileSync(join(outDir, `${locale}.avif`), avif)
      console.log(`${locale}.avif ${(avif.length / 1024).toFixed(0)} KiB`)
    }
  } finally {
    await browser.close()
  }
} else {
  for (const locale of targets) {
    writeFileSync(join(outDir, `${locale}.html`), render(locale))
    console.log(`${locale}.html`)
  }
}
