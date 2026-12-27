import { describe, expect, it } from 'vite-plus/test'

import { getLinkRel, getRelForHref } from './links'

describe('first-party link policy', () => {
  it('treats hagicode.com and its subdomains as first-party', () => {
    expect(getRelForHref('https://hagicode.com/')).toBe('noopener')
    expect(getRelForHref('https://www.hagicode.com/desktop/')).toBe('noopener')
    expect(getRelForHref('https://docs.hagicode.com/blog/')).toBe('noopener')
    expect(getRelForHref('https://COST.HAGICODE.COM')).toBe('noopener')
    expect(getRelForHref('http://index.hagicode.com/')).toBe('noopener')
  })

  it('treats the HagiCode-org GitHub organization as first-party, case-insensitively', () => {
    expect(getRelForHref('https://github.com/HagiCode-org/site')).toBe('noopener')
    expect(getRelForHref('https://github.com/HagiCode-org/')).toBe('noopener')
    expect(getRelForHref('https://github.com/hagicode-org/hagicode-core')).toBe('noopener')
  })

  it('treats relative and same-origin URLs as first-party', () => {
    expect(getRelForHref('/desktop/')).toBe('noopener')
    expect(getRelForHref('#store')).toBe('noopener')
    expect(getRelForHref('https://www.hagicode.com/about/')).toBe('noopener')
  })

  it('treats Discord, Steam, Microsoft Store and other hosts as third-party', () => {
    expect(getRelForHref('https://discord.gg/b5kDHUcUZY')).toBe('noopener noreferrer')
    expect(getRelForHref('https://store.steampowered.com/app/4625540/Hagicode/')).toBe('noopener noreferrer')
    expect(getRelForHref('https://apps.microsoft.com/detail/9N3PM0N3SVDW')).toBe('noopener noreferrer')
    expect(getRelForHref('https://www.bilibili.com/video/BV1z4oWB3EpY')).toBe('noopener noreferrer')
    expect(getRelForHref('https://www.youtube.com/watch?v=AQ8oSTW6wNQ')).toBe('noopener noreferrer')
    expect(getRelForHref('https://github.com/other-org/site')).toBe('noopener noreferrer')
    expect(getRelForHref('https://github.com/')).toBe('noopener noreferrer')
  })

  it('rejects look-alike hosts and paths that only contain the first-party string', () => {
    expect(getRelForHref('https://hagicode.com.evil.example/')).toBe('noopener noreferrer')
    expect(getRelForHref('https://nothagicode.com/')).toBe('noopener noreferrer')
    expect(getRelForHref('https://evilhagicode.com/')).toBe('noopener noreferrer')
    expect(getRelForHref('https://github.com/HagiCode-org-fake/site')).toBe('noopener noreferrer')
    expect(getRelForHref('https://example.com/hagicode.com')).toBe('noopener noreferrer')
    expect(getRelForHref('https://example.com/?next=https://hagicode.com/')).toBe('noopener noreferrer')
    expect(getRelForHref('https://example.com/github.com/HagiCode-org/site')).toBe('noopener noreferrer')
  })

  it('rejects non-http(s) protocols and malformed URLs', () => {
    expect(getRelForHref('mailto:hello@hagicode.com')).toBe('noopener noreferrer')
    expect(getRelForHref('tel:+1555')).toBe('noopener noreferrer')
    expect(getRelForHref('javascript:void(0)')).toBe('noopener noreferrer')
    expect(getRelForHref('https://[invalid')).toBe('noopener noreferrer')
  })
})

describe('getRelForHref', () => {
  it('returns noopener for first-party destinations', () => {
    expect(getRelForHref('https://github.com/HagiCode-org/site')).toBe('noopener')
    expect(getRelForHref('https://cost.hagicode.com')).toBe('noopener')
  })

  it('returns noopener noreferrer for third-party destinations', () => {
    expect(getRelForHref('https://discord.gg/b5kDHUcUZY')).toBe('noopener noreferrer')
    expect(getRelForHref('https://hagicode.com.evil.example/')).toBe('noopener noreferrer')
    expect(getRelForHref('https://github.com/HagiCode-org-fake/site')).toBe('noopener noreferrer')
  })
})

describe('getLinkRel', () => {
  it('returns noopener for first-party external links (GitHub org and *.hagicode.com)', () => {
    expect(getLinkRel('github')).toBe('noopener')
    expect(getLinkRel('costCalculator')).toBe('noopener')
  })

  it('returns noopener noreferrer for third-party external links (Discord, QQ group)', () => {
    expect(getLinkRel('discord')).toBe('noopener noreferrer')
    expect(getLinkRel('qqGroup')).toBe('noopener noreferrer')
  })

  it('returns undefined for same-tab links', () => {
    expect(getLinkRel('website')).toBeUndefined()
    expect(getLinkRel('docs')).toBeUndefined()
  })
})
