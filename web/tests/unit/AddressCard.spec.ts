import { describe, expect, it, vi } from 'vitest'
import { mountWithVuetify } from '../helpers/mount'
import AddressCard from '../../app/components/account/AddressCard.vue'
import type { Address } from '../../app/types/account'

const address: Address = {
  id: 1,
  label: 'home',
  name: 'أحمد علي',
  phone: '+201234567890',
  address_line1: 'شارع النيل',
  address_line2: null,
  city: 'القاهرة',
  region: null,
  country: 'EG',
  postal_code: null,
  latitude: null,
  longitude: null,
  is_default: false,
  created_at: null,
}

function buttonByText(wrapper: ReturnType<typeof mountWithVuetify>, text: string) {
  return wrapper.findAll('button').find((button) => button.text().includes(text))
}

describe('AddressCard', () => {
  it('renders contact and address details', () => {
    const wrapper = mountWithVuetify(AddressCard, { props: { address } })
    expect(wrapper.text()).toContain('أحمد علي')
    expect(wrapper.text()).toContain('+201234567890')
    expect(wrapper.text()).toContain('شارع النيل')
    expect(wrapper.text()).toContain('القاهرة')
  })

  it('emits edit and remove', async () => {
    const wrapper = mountWithVuetify(AddressCard, { props: { address } })
    await buttonByText(wrapper, 'تعديل')?.trigger('click')
    await buttonByText(wrapper, 'حذف')?.trigger('click')
    expect(wrapper.emitted('edit')).toHaveLength(1)
    expect(wrapper.emitted('remove')).toHaveLength(1)
  })

  it('offers to set default when not default yet', async () => {
    const wrapper = mountWithVuetify(AddressCard, { props: { address } })
    await buttonByText(wrapper, 'تعيين افتراضي')?.trigger('click')
    expect(wrapper.emitted('setDefault')).toHaveLength(1)
  })

  it('hides the default action once the address is default', () => {
    const wrapper = mountWithVuetify(AddressCard, {
      props: { address: { ...address, is_default: true } },
    })
    expect(wrapper.text()).toContain('افتراضي')
    expect(buttonByText(wrapper, 'تعيين افتراضي')).toBeUndefined()
  })
})