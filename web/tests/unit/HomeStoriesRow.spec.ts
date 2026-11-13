import { flushPromises } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mountWithVuetify } from '../helpers/mount'
import HomeStoriesRow from '../../app/components/feature/HomeStoriesRow.vue'

const { api } = vi.hoisted(() => ({ api: vi.fn() }))
vi.mock('~/utils/http', () => ({ api }))
const global = { stubs: { NuxtLink: { props: ['to'], template: '<a :href="to"><slot /></a>' } } }

describe('HomeStoriesRow', () => {
  beforeEach(() => { api.mockReset() })

  it('reserves five placeholders then cycles ring tones without changing avatar size', async () => {
    let resolve!: (value: unknown) => void
    api.mockReturnValue(new Promise(done => { resolve = done }))
    const wrapper = mountWithVuetify(HomeStoriesRow, { global })
    expect(wrapper.findAll('.story-ring--placeholder')).toHaveLength(5)
    expect(wrapper.findAll('.story-name--placeholder')).toHaveLength(5)
    expect(wrapper.find('.stories-track').attributes('aria-hidden')).toBe('true')
    resolve({ data: Array.from({ length: 6 }, (_, index) => ({ public_id: String(index), username: `user${index}`, display_name: 'سارة', avatar: null })) })
    await flushPromises()
    const links = wrapper.findAll('.story-link')
    expect(links.map(link => link.classes()[1])).toEqual(['story-link--coral', 'story-link--sky', 'story-link--yellow', 'story-link--mint', 'story-link--sand', 'story-link--coral'])
    expect(wrapper.findAll('.story-ring--placeholder')).toHaveLength(0)
    expect(wrapper.findAll('.story-initial')).toHaveLength(6)
    wrapper.unmount()
  })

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
