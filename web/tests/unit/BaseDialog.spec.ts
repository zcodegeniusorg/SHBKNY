import { DOMWrapper, flushPromises } from '@vue/test-utils'
import { nextTick } from 'vue'
import { mountWithVuetify } from '../helpers/mount'
import BaseDialog from '../../app/components/base/BaseDialog.vue'

describe('BaseDialog', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('renders its content when open', async () => {
    const wrapper = mountWithVuetify(BaseDialog, {
      props: { modelValue: true, title: 'تأكيد' },
      slots: { default: 'هل تريد الحذف؟' },
    })
    await flushPromises()
    await nextTick()
    const body = document.body.textContent ?? ''
    expect(body).toContain('تأكيد')
    expect(body).toContain('هل تريد الحذف؟')
    wrapper.unmount()
  })

  it('emits update:modelValue(false) when closed via the close button', async () => {
    const wrapper = mountWithVuetify(BaseDialog, {
      props: { modelValue: true, title: 'إغلاق' },
    })
    await flushPromises()
    await nextTick()
    const close = document.body.querySelector('button[aria-label="close"]')
    expect(close).toBeTruthy()
    await new DOMWrapper(close as Element).trigger('click')
    const emitted = wrapper.emitted('update:modelValue')
    expect(emitted).toBeTruthy()
    expect(emitted!.at(-1)).toEqual([false])
    wrapper.unmount()
  })
})