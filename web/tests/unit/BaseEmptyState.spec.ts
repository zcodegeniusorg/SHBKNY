import { mountWithVuetify } from '../helpers/mount'
import BaseEmptyState from '../../app/components/base/BaseEmptyState.vue'

describe('BaseEmptyState', () => {
  it('renders title, text and action', () => {
    const wrapper = mountWithVuetify(BaseEmptyState, {
      props: { title: 'لا توجد نتائج', text: 'جرّب كلمة أخرى', actionText: 'مسح البحث' },
    })
    expect(wrapper.text()).toContain('لا توجد نتائج')
    expect(wrapper.text()).toContain('جرّب كلمة أخرى')
    expect(wrapper.text()).toContain('مسح البحث')
  })

  it('emits action when the action button is clicked', async () => {
    const wrapper = mountWithVuetify(BaseEmptyState, {
      props: { actionText: 'إعادة المحاولة' },
    })
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('action')).toHaveLength(1)
  })
})