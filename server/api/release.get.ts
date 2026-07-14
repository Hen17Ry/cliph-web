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

const REPOSITORY = 'Hen17Ry/cliph'

const RELEASES_URL =
  `https://github.com/${REPOSITORY}/releases`

const FALLBACK_VERSION = 'v0.1.0'

const FALLBACK_FILENAME =
  'cliph_0.1.0_amd64.deb'

const githubHeaders = {
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'User-Agent': 'cliph-official-website',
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

      const debAsset =
        latestRelease.assets.find(
          asset =>
            asset.name.endsWith('_amd64.deb'),
        )
        ?? latestRelease.assets.find(
          asset =>
            asset.name.endsWith('.deb'),
        )

      const checksumAsset =
        latestRelease.assets.find(
          asset =>
            asset.name === 'SHA256SUMS',
        )

      const totalDownloads =
        releases.reduce(
          (releaseTotal, release) => {
            const releaseDownloads =
              release.assets.reduce(
                (assetTotal, asset) =>
                  assetTotal
                  + asset.download_count,
                0,
              )

            return releaseTotal
              + releaseDownloads
          },
          0,
        )

      if (!debAsset) {
        return {
          available: false,
          version: latestRelease.tag_name,
          releaseName:
            latestRelease.name
            ?? latestRelease.tag_name,
          filename: FALLBACK_FILENAME,
          downloadUrl: latestRelease.html_url,
          releaseUrl: latestRelease.html_url,
          downloadCount: 0,
          totalDownloads,
          size: 0,
          publishedAt:
            latestRelease.published_at,
          checksumUrl:
            checksumAsset
              ?.browser_download_url
            ?? null,
        }
      }

      return {
        available: true,
        version: latestRelease.tag_name,
        releaseName:
          latestRelease.name
          ?? latestRelease.tag_name,
        filename: debAsset.name,
        downloadUrl:
          debAsset.browser_download_url,
        releaseUrl: latestRelease.html_url,
        downloadCount:
          debAsset.download_count,
        totalDownloads,
        size: debAsset.size,
        publishedAt:
          latestRelease.published_at,
        checksumUrl:
          checksumAsset
            ?.browser_download_url
          ?? null,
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
        filename: FALLBACK_FILENAME,
        downloadUrl: RELEASES_URL,
        releaseUrl: RELEASES_URL,
        downloadCount: 0,
        totalDownloads: 0,
        size: 0,
        publishedAt: null,
        checksumUrl: null,
      }
    }
  },
  {
    maxAge: 60 * 15,
  },
)
