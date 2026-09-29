import { describe, expect, it } from 'vitest'
import { mountWithVuetify } from '../helpers/mount'
import OrderStatusTimeline from '../../app/components/feature/OrderStatusTimeline.vue'
import type { OrderStatusHistoryEntry } from '../../app/types/orders'

const entries: OrderStatusHistoryEntry[] = [
  {
    id: 1,
    sub_order_id: 10,
    from_status: null,
    to_status: 'pending_payment',
    actor: 'system',
    note: null,
    created_at: '2026-09-29T10:00:00+00:00',
  },
  {
    id: 2,
    sub_order_id: 10,
    from_status: 'pending_payment',
    to_status: 'paid',
    actor: 'merchant',
    note: 'استلمنا الدفعة',
    created_at: '2026-09-29T10:05:00+00:00',
  },
  {
    id: 3,
    sub_order_id: null,
    from_status: 'paid',
    to_status: 'cancelled',
    actor: 'customer',
    note: null,
    created_at: '2026-09-29T10:10:00+00:00',
  },
]

describe('OrderStatusTimeline', () => {
  it('renders one item per entry in the given order with status labels', () => {
    const wrapper = mountWithVuetify(OrderStatusTimeline, { props: { entries } })

    const items = wrapper.findAll('.order-status-timeline__item')
    expect(items).toHaveLength(3)
    expect(items[0]!.text()).toContain('بانتظار الدفع')
    expect(items[1]!.text()).toContain('مدفوع')
    expect(items[2]!.text()).toContain('ملغي')
  })

  it('shows the Arabic actor label and the note', () => {
    const wrapper = mountWithVuetify(OrderStatusTimeline, { props: { entries } })

    const actors = wrapper.findAll('.order-status-timeline__actor').map((node) => node.text())
    expect(actors).toEqual(['النظام', 'التاجر', 'العميل'])

    const notes = wrapper.findAll('.order-status-timeline__note')
    expect(notes).toHaveLength(1)
    expect(notes[0]!.text()).toBe('استلمنا الدفعة')
  })

  it('shows the store name only for rows mapped to a sub-order', () => {
    const wrapper = mountWithVuetify(OrderStatusTimeline, {
      props: { entries, storeNames: { 10: 'متجر النور' } },
    })

    const stores = wrapper.findAll('.order-status-timeline__store')
    expect(stores.map((node) => node.text())).toEqual(['متجر النور', 'متجر النور'])
    expect(wrapper.findAll('.order-status-timeline__item')[2]!.text()).not.toContain('متجر النور')
  })

  it('omits store names when no map is given', () => {
    const wrapper = mountWithVuetify(OrderStatusTimeline, { props: { entries } })

    expect(wrapper.find('.order-status-timeline__store').exists()).toBe(false)
  })

  it('renders nothing for empty entries', () => {
    const wrapper = mountWithVuetify(OrderStatusTimeline, { props: { entries: [] } })

    expect(wrapper.find('[data-testid="order-status-timeline"]').exists()).toBe(false)
    expect(wrapper.find('.order-status-timeline__item').exists()).toBe(false)
  })
})
