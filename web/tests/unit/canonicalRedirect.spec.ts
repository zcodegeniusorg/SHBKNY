import { describe, expect, it } from 'vitest'

import { canonicalRedirectFrom } from '~/utils/http'

/**
 * استهلاك 301 بلا `Location`.
 *
 * الخادم يجيب `{"data":{"redirect_to":"newname"},"meta":{},"errors":[]}`
 * بحالة 301 (`PublicInfluencerController::show` و`StoreController::show`).
 * `ofetch` لا يتتبّع تحويلاً بلا `Location` ⇒ يرميه، و`mapFetchError` لا
 * يقرأ `data.redirect_to`. بدون هذه الدالة يعرض متجرٌ/مشهورٌ باسم قديم
 * حالة «غير موجود».
 */
function notFoundRedirect(status: number, redirectTo?: string) {
  return {
    response: { status },
    data: { data: redirectTo === undefined ? {} : { redirect_to: redirectTo }, meta: {}, errors: [] },
  }
}

describe('canonicalRedirectFrom()', () => {
  it('reads redirect_to from a 301', () => {
    expect(canonicalRedirectFrom(notFoundRedirect(301, 'newname'))).toBe('newname')
  })

  it('reads redirect_to from a 308', () => {
    expect(canonicalRedirectFrom(notFoundRedirect(308, 'newname'))).toBe('newname')
  })

  it('returns null for a plain 404', () => {
    expect(canonicalRedirectFrom(notFoundRedirect(404))).toBeNull()
  })

  it('ignores redirect_to on a non-redirect status', () => {
    /*
     * 422/404 ومعهما `redirect_to` = استجابة مُلفَّقة أو خادم يردّ 200 على
     * كل شيء. التحويل عندها يجعلنا نُحلّل مساراً لم يطلبه المستخدم.
     */
    expect(canonicalRedirectFrom(notFoundRedirect(200, 'newname'))).toBeNull()
    expect(canonicalRedirectFrom(notFoundRedirect(422, 'newname'))).toBeNull()
    expect(canonicalRedirectFrom(notFoundRedirect(500, 'newname'))).toBeNull()
  })

  it('returns null when the envelope has no data object', () => {
    expect(canonicalRedirectFrom({ response: { status: 301 } })).toBeNull()
    expect(canonicalRedirectFrom({ response: { status: 301 }, data: {} })).toBeNull()
  })

  it('returns null for an empty or non-string target', () => {
    expect(canonicalRedirectFrom(notFoundRedirect(301, ''))).toBeNull()
    expect(canonicalRedirectFrom(notFoundRedirect(301, 42 as unknown as string))).toBeNull()
  })

  it('returns null for null or undefined', () => {
    expect(canonicalRedirectFrom(null)).toBeNull()
    expect(canonicalRedirectFrom(undefined)).toBeNull()
  })
})
