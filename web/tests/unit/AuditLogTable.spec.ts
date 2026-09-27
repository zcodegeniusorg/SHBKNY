import { describe, expect, it } from 'vitest'
import { mountWithVuetify } from '../helpers/mount'
import AuditLogTable from '../../app/components/admin/AuditLogTable.vue'
import type { AuditLogEntry } from '../../app/types/admin'

const logs: AuditLogEntry[] = [
  {
    id: 1,
    action: 'admin.settings.update',
    actor_type: 'App\\Models\\User',
    actor_id: 1,
    entity_type: 'App\\Models\\Setting',
    entity_id: 3,
    old_values: {},
    new_values: { keys: ['site.name'] },
    ref: 'D:\\SHBKNY\\backend\\routes\\admin.php',
    ip: '127.0.0.1',
    user_agent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36',
    created_at: '2026-09-15T10:00:00+00:00',
  },
  {
    id: 2,
    action: 'user.register',
    actor_type: 'App\\Models\\User',
    actor_id: 2,
    entity_type: 'App\\Models\\User',
    entity_id: 2,
    old_values: {},
    new_values: { name: 'أحمد' },
    ref: null,
    ip: null,
    user_agent: null,
    created_at: '2026-09-15T09:00:00+00:00',
  },
]

const meta = { current_page: 1, per_page: 15, total: 2, last_page: 1, from: 1, to: 2 }

function buttonByText(wrapper: ReturnType<typeof mountWithVuetify>, text: string) {
  return wrapper.findAll('button').find((button) => button.text().includes(text))
}

describe('AuditLogTable', () => {
  it('renders the log rows with action and entity info', () => {
    const wrapper = mountWithVuetify(AuditLogTable, { props: { logs, meta, loading: false } })

    expect(wrapper.text()).toContain('admin.settings.update')
    expect(wrapper.text()).toContain('user.register')
    expect(wrapper.text()).toContain('#3')
  })

  it('shows an empty state when there are no logs', () => {
    const wrapper = mountWithVuetify(AuditLogTable, { props: { logs: [], meta: null, loading: false } })

    expect(wrapper.text()).toContain('لا توجد أحداث')
  })

  it('expands a row to reveal new values', async () => {
    const wrapper = mountWithVuetify(AuditLogTable, { props: { logs, meta, loading: false } })

    await wrapper.findAll('.cursor-pointer')[0].trigger('click')

    expect(wrapper.text()).toContain('site.name')
  })

  it('emits update:page when moving to the next page', async () => {
    const wrapper = mountWithVuetify(AuditLogTable, {
      props: { logs, meta: { ...meta, current_page: 1, last_page: 3 }, loading: false, page: 1 },
    })

    await buttonByText(wrapper, 'التالي')!.trigger('click')
    expect(wrapper.emitted('update:page')).toEqual([[2]])
  })

  it('does not advance past the last page', async () => {
    const wrapper = mountWithVuetify(AuditLogTable, {
      props: { logs, meta: { ...meta, current_page: 1, last_page: 1 }, loading: false, page: 1 },
    })

    const next = buttonByText(wrapper, 'التالي')
    expect(next?.classes()).toContain('v-btn--disabled')
    await next!.trigger('click')
    expect(wrapper.emitted('update:page')).toBeUndefined()
  })

  it('emits refresh when the update button is clicked', async () => {
    const wrapper = mountWithVuetify(AuditLogTable, { props: { logs, meta, loading: false } })

    await buttonByText(wrapper, 'تحديث')!.trigger('click')
    expect(wrapper.emitted('refresh')).toHaveLength(1)
  })

  it('renders only first page range text from meta', () => {
    const wrapper = mountWithVuetify(AuditLogTable, { props: { logs, meta, loading: false } })

    expect(wrapper.text()).toContain('من 2 حدثًا')
  })
})