import { safeRedirect } from '~/utils/safe-redirect'

/** Destination for public content entered in the admin interface. */
export function publicLink(value: string | null | undefined): string | null {
  const link = value?.trim()
  if (!link || /[\x00-\x1f\x7f\\]/.test(link)) return null
  if (safeRedirect(link)) return link
  try {
    const url = new URL(link)
    return (url.protocol === 'https:' || url.protocol === 'http:') && !url.username && !url.password ? link : null
  } catch {
    return null
  }
}
