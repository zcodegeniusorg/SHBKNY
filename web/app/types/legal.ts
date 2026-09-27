import type { ApiEnvelope } from '~/types/auth'

export interface LegalPageListItem {
  key: string
  title: string
  version: number
  is_mandatory: boolean
}

export interface PublicLegalPage {
  key: string
  title: string
  content: string
  version: number
  updated_at: string | null
}

export interface RequiredConsent {
  key: string
  title: string
  version: number
}

export interface ConsentPayload {
  policy_key: string
  policy_version: string
  consent_type?: 'agreement' | 'rejection'
}

export interface UserConsent {
  id: number
  policy_key: string
  policy_version: string
  consent_type: 'agreement' | 'rejection'
  consented_at: string
}

export type LegalPageEnvelope = ApiEnvelope<PublicLegalPage>
export type RequiredConsentEnvelope = ApiEnvelope<RequiredConsent[]>