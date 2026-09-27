import { defineComponent, nextTick } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import { useLocale } from 'vuetify'
import { VLocaleProvider } from 'vuetify/components/VLocaleProvider'
import { resetDirection, useDirection } from '../../app/composables/useDirection'
import { createTestVuetify } from '../helpers/vuetify'

const RtlProbe = defineComponent({
  setup() {
    const { isRtl } = useLocale()
    return { isRtl }
  },
  template: `<span data-test="probe">{{ isRtl ? 'rtl' : 'ltr' }}</span>`,
})

/**
 * Host that binds VLocaleProvider to the shared language state and reads
 * Vuetify's `useLocale().isRtl` — proving direction responds to useLocale.
 */
const Host = defineComponent({
  components: { RtlProbe, VLocaleProvider },
  setup() {
    const direction = useDirection()
    return direction
  },
  template: `
    <VLocaleProvider :locale="language">
      <div>
        <span data-test="dir">{{ dir }}</span>
        <RtlProbe />
      </div>
    </VLocaleProvider>
  `,
})

describe('useDirection', () => {
  beforeEach(() => {
    resetDirection()
  })

  afterEach(() => {
    document.documentElement.dir = ''
    document.documentElement.lang = ''
  })

  it('defaults to RTL in Arabic', () => {
    const wrapper = mount(Host, {
      attachTo: document.body,
      global: { plugins: [createTestVuetify('ar')] },
    })
    expect(wrapper.vm.dir).toBe('rtl')
    expect(wrapper.vm.language).toBe('ar')
    expect(wrapper.find('[data-test="dir"]').text()).toBe('rtl')
    expect(wrapper.find('[data-test="probe"]').text()).toBe('rtl')
    expect(document.documentElement.dir).toBe('rtl')
    wrapper.unmount()
  })

  it('switches to LTR when moving to English', async () => {
    const wrapper = mount(Host, {
      attachTo: document.body,
      global: { plugins: [createTestVuetify('ar')] },
    })
    wrapper.vm.setLanguage('en')
    await flushPromises()
    await nextTick()
    expect(wrapper.vm.dir).toBe('ltr')
    expect(wrapper.vm.isRtl).toBe(false)
    expect(wrapper.find('[data-test="dir"]').text()).toBe('ltr')
    expect(wrapper.find('[data-test="probe"]').text()).toBe('ltr')
    expect(document.documentElement.dir).toBe('ltr')
    wrapper.unmount()
  })

  it('toggles back and forth', async () => {
    const wrapper = mount(Host, {
      attachTo: document.body,
      global: { plugins: [createTestVuetify('ar')] },
    })
    wrapper.vm.toggleDirection()
    await flushPromises()
    await nextTick()
    expect(wrapper.vm.dir).toBe('ltr')
    wrapper.vm.toggleDirection()
    await flushPromises()
    await nextTick()
    expect(wrapper.vm.dir).toBe('rtl')
    wrapper.unmount()
  })
})