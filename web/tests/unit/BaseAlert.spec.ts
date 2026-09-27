import { mountWithVuetify } from '../helpers/mount'
import BaseAlert from '../../app/components/base/BaseAlert.vue'

describe('BaseAlert', () => {
  it('renders the title and text', () => {
    const wrapper = mountWithVuetify(BaseAlert, {
      props: { title: 'نجحت العملية', text: 'تم إرسال الطلب بنجاح', type: 'success' },
    })
    expect(wrapper.text()).toContain('نجحت العملية')
    expect(wrapper.text()).toContain('تم إرسال الطلب بنجاح')
  })

  it('shows the error icon for the error type', () => {
    const wrapper = mountWithVuetify(BaseAlert, {
      props: { title: 'فشل', type: 'error' },
    })
    expect(wrapper.find('i.mdi-alert-circle-outline').exists()).toBe(true)
  })

  it('emits update:modelValue when dismissed', async () => {
    const wrapper = mountWithVuetify(BaseAlert, {
      props: { title: 'مؤقت', type: 'info', closable: true },
    })
    await wrapper.find('.v-alert__close .v-btn').trigger('click')
    expect(wrapper.emitted('update:modelValue')).toBeTruthy()
  })
})