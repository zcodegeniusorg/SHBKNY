import { describe, expect, it } from 'vitest'
import { variantAttributeLabel } from '../../app/utils/variants'

describe('variant attribute labels', () => {
  it.each([
    ['size', 'المقاس'], ['color', 'اللون'], ['volume', 'الحجم'], ['storage', 'السعة'], ['material', 'material'],
  ])('labels %s', (key, label) => {
    expect(variantAttributeLabel(key)).toBe(label)
  })
})
