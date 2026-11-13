/**
 * Only same-site paths are allowed as a post-login destination, so a crafted
 * `?redirect=https://evil.example` link cannot send a signed-in user away.
 */
export function safeRedirect(value: unknown): string | null {
  if (typeof value !== 'string') return null
  if (!value.startsWith('/') || value.startsWith('//') || value.startsWith('/\\')) return null
  return value
}
