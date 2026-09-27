export type NotificationKey = 'marketing' | 'order_updates' | 'promotions' | 'security'

export type NotificationPreferences = Partial<Record<NotificationKey, boolean>>

export interface Profile {
  id: number
  name: string
  email: string | null
  phone: string | null
  email_verified_at: string | null
  phone_verified_at: string | null
  role: string
  roles: string[]
  avatar_url: string | null
  country: string | null
  region: string | null
  locale: string
  currency: string
  notification_preferences: NotificationPreferences
  is_active: boolean
  created_at: string
}

export interface ProfilePayload {
  name?: string
  locale?: string
  currency?: string
  country?: string | null
  region?: string | null
  notification_preferences?: NotificationPreferences | null
}

export type AddressLabel = 'home' | 'office' | 'other'

export interface Address {
  id: number
  label: AddressLabel
  name: string
  phone: string
  address_line1: string
  address_line2: string | null
  city: string
  region: string | null
  country: string | null
  postal_code: string | null
  latitude: number | null
  longitude: number | null
  is_default: boolean
  created_at: string | null
}

export interface AddressPayload {
  label: AddressLabel
  name: string
  phone: string
  address_line1: string
  address_line2?: string | null
  city: string
  region?: string | null
  country?: string | null
  postal_code?: string | null
  latitude?: number | null
  longitude?: number | null
  is_default?: boolean
}

export interface PaginationMeta {
  current_page: number
  per_page: number
  total: number
  last_page: number
  from: number | null
  to: number | null
}