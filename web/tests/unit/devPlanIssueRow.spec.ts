import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import DevPlanIssueRow from '../../app/components/dev/DevPlanIssueRow.vue'
import DevPlanItemRow from '../../app/components/dev/DevPlanItemRow.vue'
import { mountWithVuetify } from '../helpers/mount'
import type { DevPlanIssue, DevPlanItem } from '../../app/types/dev-plan'

const issue = (overrides: Partial<DevPlanIssue> = {}): DevPlanIssue => ({
  id: 14,
  source: 'github',
  source_number: 14,
  source_url: 'https://github.com/zcodegeniusorg/SHBKNY/issues/14',
  title: '3.3 — استعلامات المقارنة',
  body: null,
  status: 'open',
  local_status: 'todo',
  issue_type: 'bug',
  milestone: null,
  labels: [],
  sort_order: 1,
  dev_plan_scope_id: 3,
  dev_plan_item_id: null,
  ...overrides,
})

const item = (overrides: Partial<DevPlanItem> = {}): DevPlanItem => ({
  id: 7,
  code: '3.3.1',
  title: 'طبقة استعلام المقارنة',
  is_done: false,
  status: 'todo',
  sort_order: 1,
  notes: null,
  issues: [],
  ...overrides,
})

describe('DevPlanIssueRow finish button', () => {
  it('labels the action with the full words, not an icon alone', () => {
    const wrapper = mountWithVuetify(DevPlanIssueRow, { props: { issue: issue() } })

    const button = wrapper.findComponent({ name: 'VBtn' })
    expect(wrapper.text()).toContain('إنهاء الـissue')
    expect(button.exists()).toBe(true)
    wrapper.unmount()
  })

  it('emits done when finished and todo when reopened', async () => {
    const wrapper = mountWithVuetify(DevPlanIssueRow, { props: { issue: issue() } })

    const finish = wrapper.findAllComponents({ name: 'VBtn' }).find((btn) =>
      btn.text().includes('إنهاء'),
    )
    expect(finish).toBeDefined()
    await finish!.trigger('click')
    expect(wrapper.emitted('status')).toEqual([['done']])

    await wrapper.setProps({ issue: issue({ local_status: 'done' }) })
    await nextTick()

    const reopen = wrapper.findAllComponents({ name: 'VBtn' }).find((btn) =>
      btn.text().includes('إعادة الفتح'),
    )
    expect(reopen).toBeDefined()
    await reopen!.trigger('click')
    expect(wrapper.emitted('status')).toEqual([['done'], ['todo']])
    wrapper.unmount()
  })

  it('hides the actions entirely for a read-only view', () => {
    const wrapper = mountWithVuetify(DevPlanIssueRow, {
      props: { issue: issue(), readonly: true },
    })

    expect(wrapper.text()).not.toContain('إنهاء')
    expect(wrapper.emitted('status')).toBeUndefined()
    wrapper.unmount()
  })
})

describe('DevPlanItemRow issue events', () => {
  it('keeps finishing an issue separate from finishing the item', async () => {
    const wrapper = mountWithVuetify(DevPlanItemRow, {
      props: { item: item({ issues: [issue()] }) },
      global: { components: { DevPlanIssueRow } },
    })

    const finish = wrapper.findAllComponents({ name: 'VBtn' }).find((btn) =>
      btn.text().includes('إنهاء الـissue'),
    )
    expect(finish).toBeDefined()
    await finish!.trigger('click')

    /* الحدث الصحيح وحده: حالة الـissue، لا حالة البند. */
    expect(wrapper.emitted('issueStatus')).toEqual([[14, 'done']])
    expect(wrapper.emitted('status')).toBeUndefined()
    wrapper.unmount()
  })
})
