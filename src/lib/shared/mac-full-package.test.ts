import { describe, expect, it } from 'vite-plus/test'

import type { DesktopIndexResponse } from './types/desktop'
import { fetchMacFullPackageRelease, MAC_FULL_PACKAGE_INDEX_JSON_URL, selectMacFullPackageRelease } from './mac-full-package'

const asset = (name: string) => ({ name, path: `v0.1.0/${name}`, size: 1024, lastModified: null })

const macIndex: DesktopIndexResponse = {
  updatedAt: '2026-12-31T00:00:00Z',
  versions: [
    {
      version: 'v0.2.0-beta.1',
      assets: [asset('hagicode-v0.2.0-beta.1-osx-arm64.dmg')],
    },
    {
      version: 'v0.1.0',
      assets: [
        asset('hagicode-v0.1.0-osx-x64.zip'),
        asset('hagicode-v0.1.0-osx-x64-unsigned.dmg'),
        asset('hagicode-v0.1.0-osx-arm64-unsigned.dmg'),
        asset('hagicode-v0.1.0-linux-x64.AppImage'),
      ],
    },
  ],
  channels: {
    stable: { latest: 'v0.1.0', versions: ['v0.1.0'] },
    beta: { latest: 'v0.2.0-beta.1', versions: ['v0.2.0-beta.1'] },
  },
}

describe('selectMacFullPackageRelease', () => {
  it('selects the stable release and orders arm64 before x64, DMG before ZIP', () => {
    const release = selectMacFullPackageRelease(macIndex)

    expect(release?.version).toBe('v0.1.0')
    expect(release?.files.map((file) => `${file.arch}:${file.format}:${file.asset.name}`)).toEqual([
      'arm64:dmg:hagicode-v0.1.0-osx-arm64-unsigned.dmg',
      'x64:dmg:hagicode-v0.1.0-osx-x64-unsigned.dmg',
      'x64:zip:hagicode-v0.1.0-osx-x64.zip',
    ])
  })

  it('marks only the "-unsigned" file names as unsigned', () => {
    const release = selectMacFullPackageRelease(macIndex)

    expect(release?.files.map((file) => file.unsigned)).toEqual([true, true, false])
  })

  it('returns null for an empty index, a missing stable channel, or no DMG file', () => {
    expect(selectMacFullPackageRelease({ updatedAt: 0, versions: [] })).toBeNull()
    expect(selectMacFullPackageRelease({ ...macIndex, channels: { stable: { latest: null, versions: [] } } })).toBeNull()
    expect(
      selectMacFullPackageRelease({
        ...macIndex,
        versions: [{ version: 'v0.1.0', assets: [asset('hagicode-v0.1.0-osx-arm64.zip')] }],
      }),
    ).toBeNull()
  })
})

describe('fetchMacFullPackageRelease', () => {
  it('reads the mac index and returns the stable release', async () => {
    const requested: string[] = []
    const fetchStub = (async (input: RequestInfo | URL) => {
      requested.push(String(input))
      return new Response(JSON.stringify(macIndex), { status: 200, headers: { 'Content-Type': 'application/json' } })
    }) as typeof fetch

    const release = await fetchMacFullPackageRelease(MAC_FULL_PACKAGE_INDEX_JSON_URL, fetchStub)

    expect(requested).toEqual(['https://index.hagicode.com/mac/index.json'])
    expect(release?.version).toBe('v0.1.0')
  })

  it('resolves to null on a 404, a malformed payload, or a network error', async () => {
    const notFound = (async () => new Response('', { status: 404 })) as typeof fetch
    const malformed = (async () => new Response(JSON.stringify({ nope: true }), { status: 200 })) as typeof fetch
    const offline = (async () => {
      throw new TypeError('network down')
    }) as typeof fetch

    await expect(fetchMacFullPackageRelease(MAC_FULL_PACKAGE_INDEX_JSON_URL, notFound)).resolves.toBeNull()
    await expect(fetchMacFullPackageRelease(MAC_FULL_PACKAGE_INDEX_JSON_URL, malformed)).resolves.toBeNull()
    await expect(fetchMacFullPackageRelease(MAC_FULL_PACKAGE_INDEX_JSON_URL, offline)).resolves.toBeNull()
  })
})
