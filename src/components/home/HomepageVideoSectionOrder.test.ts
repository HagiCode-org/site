import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vite-plus/test'

const source = readFileSync(fileURLToPath(new URL('../../page-templates/HomePage.astro', import.meta.url)), 'utf8')

describe('homepage video section order', () => {
  it('puts the full introduction in the hero and the field notes right after the use cases', () => {
    const hero = source.slice(source.indexOf('<HeroSection'), source.indexOf('/>', source.indexOf('<HeroSection')))

    expect(hero).toContain('overviewFilm=')
    expect(source).toMatch(/<UseCasesSection [^\n]*\/>\s*<FieldNotesSection /)
    expect(source).not.toContain('VideoShowcase')
  })
})
