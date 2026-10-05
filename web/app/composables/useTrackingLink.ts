import { ref } from 'vue'
import { api, mapFetchError } from '~/utils/http'

/**
 * إنشاء رابط التتبع لحملة واحدة.
 *
 * كان الـPOST وحوار النتيجة مكرّرَين في صفحة الحملات، وكان قسم الفرص بالصفحة
 * الرئيسية يعتمد على `<a href>` كامل التحميل بدلًا من إنشاء الرابط. هذا المصدر
 * الوحيد حتى لا يتغيّر سلوك الإنشاء في مكان دون الآخر.
 *
 * حالة كل نداء مستقلة (لا حالة مشتركة) لأن كل زر يفتح حواره الخاص.
 */
export function useTrackingLink() {
  /** معرّف الحملة قيد الإنشاء الآن، لعرض اللودنغ على زرها وحده. */
  const pendingId = ref<string | null>(null)
  const createdUrl = ref<string | null>(null)
  const dialog = ref(false)
  const errorMessage = ref('')

  /**
   * ينشئ رابط التتبع ويحوّل `dialog` إلى `true` لعرضه.
   * يعيد الرابط عند النجاح و`null` عند الفشل (والرسالة في `errorMessage`).
   */
  async function create(campaignId: string): Promise<string | null> {
    pendingId.value = campaignId
    errorMessage.value = ''

    try {
      const res = await api<{ data: { url: string; code: string } }>(
        '/api/v1/account/influencer/tracking-links',
        { method: 'POST', body: { campaign_id: campaignId } },
      )

      const url = res.data?.url ?? null
      if (!url) return null

      createdUrl.value = url
      dialog.value = true
      return url
    } catch (e) {
      errorMessage.value = mapFetchError(e).message
      return null
    } finally {
      pendingId.value = null
    }
  }

  return { pendingId, createdUrl, dialog, errorMessage, create }
}
