import { mountWithVuetify } from '../helpers/mount'
import BaseSkeleton from '../../app/components/base/BaseSkeleton.vue'

describe('BaseSkeleton', () => {
  it('renders a skeleton loader inside a card', () => {
    const wrapper = mountWithVuetify(BaseSkeleton, { props: { type: 'list', lines: 2 } })
    expect(wrapper.find('.v-skeleton-loader').exists()).toBe(true)
    expect(wrapper.find('.v-card').exists()).toBe(true)
  })
})