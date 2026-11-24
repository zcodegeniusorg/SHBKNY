import { describe, expect, it } from 'vitest'
import {
  can,
  isAdminRole,
  isDeveloperRole,
  permissionsForRole,
} from '../../app/utils/admin-access'
import { deriveDevPlanScopeStatus } from '../../app/utils/dev-plan-status'
import type { DevPlanItem, DevPlanScope, DevPlanStatus } from '../../app/types/dev-plan'

describe('developer access', () => {
  it('treats developer as a non-admin role', () => {
    expect(isDeveloperRole('developer')).toBe(true)
    expect(isAdminRole('developer')).toBe(false)
  })

  it('does not give the developer any admin or plan-less permission', () => {
    expect(can('developer', 'dev_plans.view')).toBe(true)
    expect(can('developer', 'dev_plans.manage')).toBe(true)
    expect(can('developer', 'users.view')).toBe(false)
    expect(can('developer', 'catalog.manage')).toBe(false)
  })

  it('keeps the role list closed to unknown roles', () => {
    expect(isDeveloperRole('root')).toBe(false)
    expect(isDeveloperRole(undefined)).toBe(false)
    expect(permissionsForRole('root')).toEqual([])
  })

  it('still gives admin the plan permissions via the full permission list', () => {
    expect(can('admin', 'dev_plans.view')).toBe(true)
    expect(can('admin', 'dev_plans.manage')).toBe(true)
  })
})

describe('deriveDevPlanScopeStatus', () => {
  const scope = (statuses: DevPlanStatus[]): DevPlanScope => ({
    id: 1,
    code: '3',
    title: 'Scope',
    sort_order: 1,
    status: 'todo',
    phase: 3,
    issues: [],
    items: statuses.map((status, index) => ({
      id: index + 1,
      code: `3.${index + 1}`,
      title: 'Item',
      is_done: status === 'done',
      status,
      sort_order: index + 1,
      notes: null,
      issues: [],
    })) as DevPlanItem[],
  })

  it('treats an empty scope as todo, never done', () => {
    expect(deriveDevPlanScopeStatus(scope([]))).toBe('todo')
  })

  it('is done only when every item is done', () => {
    expect(deriveDevPlanScopeStatus(scope(['done', 'done']))).toBe('done')
  })

  it('is in_progress when one item is done and others are not', () => {
    expect(deriveDevPlanScopeStatus(scope(['done', 'todo']))).toBe('in_progress')
    expect(deriveDevPlanScopeStatus(scope(['done', 'in_progress']))).toBe('in_progress')
    expect(deriveDevPlanScopeStatus(scope(['todo', 'in_progress']))).toBe('in_progress')
  })

  it('keeps deferred only when the whole scope is deferred', () => {
    expect(deriveDevPlanScopeStatus(scope(['deferred', 'deferred']))).toBe('deferred')
    expect(deriveDevPlanScopeStatus(scope(['deferred', 'todo']))).toBe('todo')
  })

  it('falls back to todo for mixed unfinished states', () => {
    expect(deriveDevPlanScopeStatus(scope(['todo', 'deferred']))).toBe('todo')
  })
})
