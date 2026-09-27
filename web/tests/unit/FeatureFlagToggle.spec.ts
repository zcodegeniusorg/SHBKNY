import { describe, expect, it } from 'vitest'
import { mountWithVuetify } from '../helpers/mount'
import FeatureFlagToggle from '../../app/components/admin/FeatureFlagToggle.vue'
import type { FeatureFlag, FeatureFlagPayload } from '../../app/types/admin'

const flags: FeatureFlag[] = [
  { key: 'user.registration', name: 'التسجيل مفتوح', description: 'يسمح بإنشاء حسابات جديدة.', is_enabled: true },
  { key: 'reviews', name: 'المراجعات', description: null, is_enabled: false },
]

function buttonByText(wrapper: ReturnType<typeof mountWithVuetify>, text: string) {
  return wrapper.findAll('button').find((button) => button.text().includes(text))
}

function savePayload(wrapper: ReturnType<typeof mountWithVuetify>): FeatureFlagPayload[] {
  const emitted = wrapper.emitted('save') as unknown as FeatureFlagPayload[][]
  return emitted[0][0]
}

describe('FeatureFlagToggle', () => {
  it('renders each flag with its name and switch state', () => {
    const wrapper = mountWithVuetify(FeatureFlagToggle, { props: { flags, loading: false } })

    const rows = wrapper.findAll('.flag-row')
    expect(rows).toHaveLength(2)

    const nameOf = (row: ReturnType<typeof wrapper.findAll>[number]) =>
      (row.findAll('input[type="text"]')[1].element as HTMLInputElement).value

    expect(nameOf(rows[0])).toBe('التسجيل مفتوح')
    expect(nameOf(rows[1])).toBe('المراجعات')
    expect((rows[1].find('input[type="checkbox"]').element as HTMLInputElement).checked).toBe(false)
  })

  it('toggles a flag and emits it on save', async () => {
    const wrapper = mountWithVuetify(FeatureFlagToggle, { props: { flags, loading: false } })
    const rows = wrapper.findAll('.flag-row')

    await rows[1].find('input[type="checkbox"]').setValue(true)

    const save = buttonByText(wrapper, 'حفظ التغييرات')
    expect(save?.classes()).not.toContain('v-btn--disabled')
    await save!.trigger('click')

    expect(savePayload(wrapper)).toEqual([
      {
        key: 'reviews',
        name: 'المراجعات',
        description: null,
        is_enabled: true,
      },
    ])
  })

  it('does not emit save when nothing changed', async () => {
    const wrapper = mountWithVuetify(FeatureFlagToggle, { props: { flags, loading: false } })

    const save = buttonByText(wrapper, 'حفظ التغييرات')
    expect(save?.classes()).toContain('v-btn--disabled')
    await save!.trigger('click')

    expect(wrapper.emitted('save')).toBeUndefined()
  })

  it('adds a new row and includes it in the save payload', async () => {
    const wrapper = mountWithVuetify(FeatureFlagToggle, { props: { flags, loading: false } })

    await buttonByText(wrapper, 'إضافة مفتاح جديد')!.trigger('click')
    expect(wrapper.findAll('.flag-row')).toHaveLength(3)

    const newRow = wrapper.findAll('.flag-row').at(-1)!
    const textInputs = newRow.findAll('input[type="text"]')
    await textInputs[0].setValue('cashback')
    await textInputs[1].setValue('الاسترداد النقدي')
    await newRow.find('input[type="checkbox"]').setValue(true)

    await buttonByText(wrapper, 'حفظ التغييرات')!.trigger('click')

    expect(savePayload(wrapper)).toContainEqual({
      key: 'cashback',
      name: 'الاسترداد النقدي',
      description: null,
      is_enabled: true,
    })
  })

  it('hides editing actions when canManage is false', () => {
    const wrapper = mountWithVuetify(FeatureFlagToggle, { props: { flags, loading: false, canManage: false } })

    expect(wrapper.text()).not.toContain('حفظ التغييرات')
    const rows = wrapper.findAll('.flag-row')
    expect(rows[0].find('input[type="checkbox"]').attributes('disabled')).toBeDefined()
  })
})