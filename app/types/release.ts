export interface ReleaseAsset {
  available: boolean
  filename: string
  downloadUrl: string
  downloadCount: number
  size: number
}

export interface ReleaseAssets {
  flatpak: ReleaseAsset | null
  flatpakChecksum: ReleaseAsset | null
  deb: ReleaseAsset | null
  debChecksum: ReleaseAsset | null
  installer: ReleaseAsset | null
}

export interface ReleaseInfo {
  available: boolean
  version: string
  releaseName: string
  filename: string
  downloadUrl: string
  releaseUrl: string
  downloadCount: number
  totalDownloads: number
  size: number
  publishedAt: string | null
  checksumUrl: string | null
  assets: ReleaseAssets
}
