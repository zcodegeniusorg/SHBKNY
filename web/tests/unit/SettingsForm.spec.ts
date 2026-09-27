import { describe, expect, it } from 'vitest'
import { mountWithVuetify } from '../helpers/mount'
import SettingsForm from '../../app/components/admin/SettingsForm.vue'
import type { AdminSetting, AdminSettingPayload } from '../../app/types/admin'

const settings: AdminSetting[] = [
  { key: 'site.name', value: 'SHBKNY', group: 'general', is_public: true },
  { key: 'site.maintenance', value: false, group: 'general', is_public: false },
]

function buttonByText(wrapper: ReturnType<typeof mountWithVuetify>, text: string) {
  return wrapper.findAll('button').find((button) => button.text().includes(text))
}

function savePayload(wrapper: ReturnType<typeof mountWithVuetify>): AdminSettingPayload[] {
  const emitted = wrapper.emitted('save') as unknown as AdminSettingPayload[][]
  return emitted[0][0]
}

describe('SettingsForm', () => {
  it('renders each setting row with key, value and group', () => {
    const wrapper = mountWithVuetify(SettingsForm, { props: { settings, loading: false } })

    const rows = wrapper.findAll('.setting-row')
    expect(rows).toHaveLength(2)

    const keyOf = (row: ReturnType<typeof wrapper.findAll>[number]) =>
      (row.findAll('input[type="text"]')[0].element as HTMLInputElement).value
    const groupOf = (row: ReturnType<typeof wrapper.findAll>[number]) =>
      (row.findAll('input[type="text"]')[2].element as HTMLInputElement).value

    expect(keyOf(rows[0])).toBe('site.name')
    expect(groupOf(rows[0])).toBe('general')
    expect((rows[0].find('input[type="checkbox"]').element as HTMLInputElement).checked).toBe(true)
  })

  it('emits changed payload on save and keeps unchanged rows out', async () => {
    const wrapper = mountWithVuetify(SettingsForm, { props: { settings, loading: false } })
    const rows = wrapper.findAll('.setting-row')

    const valueInputs = rows[0].findAll('input[type="text"]')
    await valueInputs[1].setValue('SHBKNY v2')

    await buttonByText(wrapper, 'حفظ التغييرات')!.trigger('click')

    expect(savePayload(wrapper)).toEqual([
      {
        key: 'site.name',
        value: 'SHBKNY v2',
        group: 'general',
        is_public: true,
      },
    ])
  })

  it('parses boolean and JSON values before saving', async () => {
    const wrapper = mountWithVuetify(SettingsForm, { props: { settings, loading: false } })
    const rows = wrapper.findAll('.setting-row')

    await rows[1].findAll('input[type="text"]')[1].setValue('{"en": true}')
    await buttonByText(wrapper, 'حفظ التغييرات')!.trigger('click')

    expect(savePayload(wrapper)[0].value).toEqual({ en: true })
  })

  it('adds a new setting (marked with a key) to the save payload', async () => {
    const wrapper = mountWithVuetify(SettingsForm, { props: { settings, loading: false } })

    await buttonByText(wrapper, 'إضافة إعداد')!.trigger('click')
    const newRow = wrapper.findAll('.setting-row').at(-1)!
    const inputs = newRow.findAll('input[type="text"]')
    await inputs[0].setValue('site.currency')
    await inputs[1].setValue('EGP')

    await buttonByText(wrapper, 'حفظ التغييرات')!.trigger('click')

    expect(savePayload(wrapper)[0]).toEqual({ key: 'site.currency', value: 'EGP', group: 'general', is_public: false })
  })

  it('hides actions when canManage is false', () => {
    const wrapper = mountWithVuetify(SettingsForm, { props: { settings, loading: false, canManage: false } })

    expect(wrapper.text()).not.toContain('حفظ التغييرات')
    expect(wrapper.text()).not.toContain('إضافة إعداد')
  })
})