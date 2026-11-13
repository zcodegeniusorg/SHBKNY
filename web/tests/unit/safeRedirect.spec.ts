import { describe, expect, it } from 'vitest'
import { safeRedirect } from '../../app/utils/safe-redirect'

describe('safeRedirect', () => {
  it.each([
    ['/checkout', '/checkout'],
    ['/products/abc?x=1', '/products/abc?x=1'],
    ['https://evil.example', null],
    ['//evil.example', null],
    ['/\\evil.example', null],
    ['checkout', null],
    [undefined, null],
    [['/checkout'], null],
  ])('%s → %s', (input, expected) => {
    expect(safeRedirect(input)).toBe(expected)
  })
})
