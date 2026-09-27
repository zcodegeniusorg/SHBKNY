import { mountWithVuetify } from '../helpers/mount'
import BaseBadge from '../../app/components/base/BaseBadge.vue'

describe('BaseBadge', () => {
  it('renders its label', () => {
    const wrapper = mountWithVuetify(BaseBadge, { props: { label: 'شحن سريع' } })
    expect(wrapper.text()).toContain('شحن سريع')
  })

  it('applies the specified color class', () => {
    const wrapper = mountWithVuetify(BaseBadge, {
      props: { label: 'خصم', color: 'error' },
    })
    expect(wrapper.get('.v-chip').classes()).toContain('v-chip--variant-flat')
    expect(wrapper.get('.v-chip').attributes('class')).toContain('error')
  })
})