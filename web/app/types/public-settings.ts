/**
 * إعداد عام مسموح بعرضه للعملاء (is_public = true) — كما يُرجعه
 * `GET /api/v1/settings`.
 */
export interface PublicSetting {
  key: string
  value: unknown
  group: string
}

export interface PublicSettingsEnvelope {
  data: PublicSetting[]
  meta: Record<string, unknown>
  errors: { code: string; message: string }[]
}
