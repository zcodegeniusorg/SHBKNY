import { describe, expect, it, vi } from 'vitest'
import { mountWithVuetify } from '../helpers/mount'
import AvatarUploader from '../../app/components/account/AvatarUploader.vue'

describe('AvatarUploader', () => {
  it('emits upload with the selected file', async () => {
    URL.createObjectURL = vi.fn(() => 'blob:preview')
    URL.revokeObjectURL = vi.fn()

    const wrapper = mountWithVuetify(AvatarUploader, { props: { src: null } })
    const input = wrapper.find('input[type="file"]')
    const file = new File(['x'], 'avatar.png', { type: 'image/png' })

    Object.defineProperty(input.element, 'files', { value: [file], configurable: true })
    await input.trigger('change')

    const uploads = wrapper.emitted('upload')
    expect(uploads).toHaveLength(1)
    expect((uploads![0][0] as File).name).toBe('avatar.png')
  })

  it('emits remove when the delete button is clicked', async () => {
    URL.revokeObjectURL = vi.fn()

    const wrapper = mountWithVuetify(AvatarUploader, { props: { src: 'http://example.com/avatar.jpg' } })
    const remove = wrapper.find('[aria-label="حذف الصورة"]')
    expect(remove.exists()).toBe(true)

    await remove.trigger('click')
    expect(wrapper.emitted('remove')).toHaveLength(1)
  })

  it('hides the delete button when there is no avatar', () => {
    const wrapper = mountWithVuetify(AvatarUploader, { props: { src: null } })
    expect(wrapper.find('[aria-label="حذف الصورة"]').exists()).toBe(false)
  })
})