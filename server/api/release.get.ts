interface GitHubAsset {
  name: string
  browser_download_url: string
  download_count: number
  size: number
}

interface GitHubRelease {
  tag_name: string
  name: string | null
  html_url: string
  published_at: string | null
  assets: GitHubAsset[]
}

interface ReleaseAsset {
  available: boolean
  filename: string
  downloadUrl: string
  downloadCount: number
  size: number
}

const REPOSITORY = 'Hen17Ry/cliph'
const RELEASES_URL =
  `https://github.com/${REPOSITORY}/releases`
const FALLBACK_VERSION = 'v0.2.0'

const githubHeaders = {
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'User-Agent': 'cliph-official-website',
}

function toReleaseAsset(
  asset: GitHubAsset | undefined,
): ReleaseAsset | null {
  if (!asset) {
    return null
  }

  return {
    available: true,
    filename: asset.name,
    downloadUrl: asset.browser_download_url,
    downloadCount: asset.download_count,
    size: asset.size,
  }
}

export default defineCachedEventHandler(
  async () => {
    try {
      const [latestRelease, releases] =
        await Promise.all([
          $fetch<GitHubRelease>(
            `https://api.github.com/repos/${REPOSITORY}/releases/latest`,
            {
              headers: githubHeaders,
            },
          ),
          $fetch<GitHubRelease[]>(
            `https://api.github.com/repos/${REPOSITORY}/releases`,
            {
              headers: githubHeaders,
              query: {
                per_page: 100,
              },
            },
          ),
        ])

      const findAsset = (
        predicate: (asset: GitHubAsset) => boolean,
      ) => latestRelease.assets.find(predicate)

      const flatpak = findAsset(asset =>
        asset.name.endsWith('.flatpak'),
      )
      const flatpakChecksum = findAsset(asset =>
        asset.name.endsWith('.flatpak.sha256'),
      )
      const deb = findAsset(asset =>
        asset.name.endsWith('_amd64.deb'),
      ) ?? findAsset(asset =>
        asset.name.endsWith('.deb'),
      )
      const debChecksum = findAsset(asset =>
        asset.name.endsWith('_amd64.deb.sha256'),
      ) ?? findAsset(asset =>
        asset.name.endsWith('.deb.sha256'),
      )
      const installer = findAsset(asset =>
        asset.name === 'install-cliph.sh',
      )

      const recommendedAsset = flatpak ?? deb
      const recommendedChecksum = flatpak
        ? flatpakChecksum
        : debChecksum

      const totalDownloads = releases.reduce(
        (releaseTotal, release) =>
          releaseTotal
          + release.assets.reduce(
            (assetTotal, asset) =>
              assetTotal + asset.download_count,
            0,
          ),
        0,
      )

      return {
        available: Boolean(recommendedAsset),
        version: latestRelease.tag_name,
        releaseName:
          latestRelease.name
          ?? latestRelease.tag_name,
        filename:
          recommendedAsset?.name
          ?? 'ClipH-0.2.0-x86_64.flatpak',
        downloadUrl:
          recommendedAsset?.browser_download_url
          ?? latestRelease.html_url,
        releaseUrl: latestRelease.html_url,
        downloadCount:
          recommendedAsset?.download_count
          ?? 0,
        totalDownloads,
        size: recommendedAsset?.size ?? 0,
        publishedAt:
          latestRelease.published_at,
        checksumUrl:
          recommendedChecksum
            ?.browser_download_url
          ?? null,
        assets: {
          flatpak: toReleaseAsset(flatpak),
          flatpakChecksum:
            toReleaseAsset(flatpakChecksum),
          deb: toReleaseAsset(deb),
          debChecksum:
            toReleaseAsset(debChecksum),
          installer: toReleaseAsset(installer),
        },
      }
    }
    catch (error) {
      console.error(
        'Impossible de récupérer la Release ClipH :',
        error,
      )

      return {
        available: false,
        version: FALLBACK_VERSION,
        releaseName:
          `ClipH ${FALLBACK_VERSION}`,
        filename:
          'ClipH-0.2.0-x86_64.flatpak',
        downloadUrl: RELEASES_URL,
        releaseUrl: RELEASES_URL,
        downloadCount: 0,
        totalDownloads: 0,
        size: 0,
        publishedAt: null,
        checksumUrl: null,
        assets: {
          flatpak: null,
          flatpakChecksum: null,
          deb: null,
          debChecksum: null,
          installer: null,
        },
      }
    }
  },
  {
    maxAge: 60 * 15,
  },
)
