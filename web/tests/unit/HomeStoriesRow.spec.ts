import { flushPromises } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mountWithVuetify } from '../helpers/mount'
import HomeStoriesRow from '../../app/components/feature/HomeStoriesRow.vue'

const { api } = vi.hoisted(() => ({ api: vi.fn() }))
vi.mock('~/utils/http', () => ({ api }))
const global = { stubs: { NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' } } }

describe('HomeStoriesRow', () => {
  beforeEach(() => { api.mockReset() })

  it('uses the existing influencer request once and links avatars and initials to profiles', async () => {
    api.mockResolvedValue({ data: [
      { public_id: '1', username: 'sara', display_name: 'سارة', avatar: '/storage/sara.jpg' },
      { public_id: '2', username: 'ali', display_name: 'علي', avatar: null },
    ] })
    const wrapper = mountWithVuetify(HomeStoriesRow, { global })
    await flushPromises()
    expect(api).toHaveBeenCalledExactlyOnceWith('/api/v1/influencers?per_page=10&sort=followers')
    expect(wrapper.find('a[href="/sara"] img').attributes('loading')).toBe('lazy')
    expect(wrapper.find('a[href="/ali"] .story-initial').text()).toBe('ع')
    expect(wrapper.findAll('.story-link')).toHaveLength(2)
    expect(wrapper.find('button').exists()).toBe(false)
    wrapper.unmount()
  })

  it.each(['empty', 'error'])('hides the row for %s results', async (result) => {
    if (result === 'error') api.mockRejectedValue(new Error('offline'))
    else api.mockResolvedValue({ data: [] })
    const wrapper = mountWithVuetify(HomeStoriesRow, { global })
    await flushPromises()
    expect(wrapper.find('.home-stories').exists()).toBe(false)
    wrapper.unmount()
  })
})
