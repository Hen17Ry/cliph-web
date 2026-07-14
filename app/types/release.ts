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
}
