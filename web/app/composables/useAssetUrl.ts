import { absoluteAsset } from '~/utils/seo'

/** يولّد راِبطًا يحوّل مسار asset نسبي (يخدمه الـ API) إلى URL مطلق. */
export function useAssetUrl(): (path: string | null | undefined) => string {
  const config = useRuntimeConfig()
  const apiBase = config.public.apiBase as string
  return (path) => absoluteAsset(path, apiBase)
}