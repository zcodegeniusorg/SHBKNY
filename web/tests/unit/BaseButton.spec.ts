import { mountWithVuetify } from '../helpers/mount'
import BaseButton from '../../app/components/base/BaseButton.vue'

describe('BaseButton', () => {
  it('renders its label', () => {
    const wrapper = mountWithVuetify(BaseButton, { props: { label: 'اشترِ الآن' } })
    expect(wrapper.text()).toContain('اشترِ الآن')
  })

  it('falls back to the slot when label is empty', () => {
    const wrapper = mountWithVuetify(BaseButton, {
      slots: { default: 'محتوى مخصص' },
    })
    expect(wrapper.text()).toContain('محتوى مخصص')
  })

  it('maps outline → outlined variant', () => {
    const wrapper = mountWithVuetify(BaseButton, {
      props: { variant: 'outline', label: 'دخول' },
    })
    expect(wrapper.get('button').classes()).toContain('v-btn--variant-outlined')
  })

  it('emits nothing but triggers the click handler', async () => {
    const onClick = vi.fn()
    const wrapper = mountWithVuetify(BaseButton, {
      props: { label: 'تابع' },
      attrs: { onClick },
    })
    await wrapper.get('button').trigger('click')
    expect(onClick).toHaveBeenCalledOnce()
  })
})