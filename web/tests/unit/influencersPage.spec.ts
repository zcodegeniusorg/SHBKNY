import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import InfluencersPage from '../../app/pages/influencers.vue'
import { createTestingPinia } from '@pinia/testing'
import { api } from '../../app/utils/http'

vi.mock('../../app/utils/http', () => ({
  api: vi.fn(),
  mapFetchError: vi.fn((e) => ({ message: e.message || 'Error' })),
}))

// `true` stubs render no slot content, which hid the whole page body; layout
// wrappers must pass their default slot through.
const passthrough = defineComponent({
  setup: (_, { slots }) => () => h('div', slots.default?.()),
})

const stubs = {
  VContainer: passthrough,
  VRow: passthrough,
  VCol: passthrough,
  VCard: passthrough,
  VTextField: true,
  VSelect: true,
  VAutocomplete: true,
  VSkeletonLoader: true,
  BaseErrorState: true,
  BaseEmptyState: true,
  InfluencerCard: true,
  VPagination: true,
}

describe('Influencers Page', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders loading skeletons initially', () => {
    vi.mocked(api).mockImplementation(() => new Promise(() => {}))
    const wrapper = mount(InfluencersPage, {
      global: {
        plugins: [createTestingPinia()],
        stubs,
      }
    })

    expect(wrapper.findAllComponents({ name: 'VSkeletonLoader' }).length).toBeGreaterThan(0)
  })

  it('renders influencer cards on successful load', async () => {
    vi.mocked(api).mockResolvedValue({
      data: [
        {
          public_id: 'inf1',
          username: 'user1',
          display_name: 'User 1',
          niche: 'fashion',
          followers_count: 1000,
        }
      ],
      meta: {
        pagination: { current_page: 1, last_page: 1, total: 1, from: 1, to: 1 }
      }
    })

    const wrapper = mount(InfluencersPage, {
      global: {
        plugins: [createTestingPinia()],
        stubs,
      }
    })

    await flushPromises()
    expect(wrapper.findComponent({ name: 'InfluencerCard' }).exists()).toBe(true)
    expect(wrapper.findComponent({ name: 'BaseEmptyState' }).exists()).toBe(false)
  })
})

function flushPromises() {
  return new Promise(resolve => setTimeout(resolve, 0))
}
