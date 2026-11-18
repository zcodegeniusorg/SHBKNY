import { mount, type MountingOptions } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'
import { vi } from 'vitest'
import BaseAlert from '../../app/components/base/BaseAlert.vue'
import BaseBadge from '../../app/components/base/BaseBadge.vue'
import BaseButton from '../../app/components/base/BaseButton.vue'
import BaseCard from '../../app/components/base/BaseCard.vue'
import BaseDialog from '../../app/components/base/BaseDialog.vue'
import BaseEmptyState from '../../app/components/base/BaseEmptyState.vue'
import BaseErrorState from '../../app/components/base/BaseErrorState.vue'
import BaseRating from '../../app/components/base/BaseRating.vue'
import BaseSelect from '../../app/components/base/BaseSelect.vue'
import BaseSkeleton from '../../app/components/base/BaseSkeleton.vue'
import BaseTextField from '../../app/components/base/BaseTextField.vue'
import LoadingOverlay from '../../app/components/base/LoadingOverlay.vue'
import HomeSectionBox from '../../app/components/feature/HomeSectionBox.vue'
import SectionHeading from '../../app/components/feature/SectionHeading.vue'
import { createTestVuetify } from './vuetify'

/** `HomeSectionBox` هو غلاف كل أقسام الرئيسية، و`SectionHeading` عنوانه. */
export const baseComponents = {
  BaseAlert,
  BaseBadge,
  BaseButton,
  BaseCard,
  BaseDialog,
  BaseEmptyState,
  BaseErrorState,
  BaseRating,
  BaseSelect,
  BaseSkeleton,
  BaseTextField,
  LoadingOverlay,
  HomeSectionBox,
  SectionHeading,
}

type Options = MountingOptions<unknown>

export function mountWithVuetify(component: unknown, options: Options = {}, locale: 'ar' | 'en' = 'ar') {
  const override = options.global ?? {}
  const combined = {
    ...options,
    global: {
      // `createTestingPinia` ضروري للمكوّنات التي تقرأ متاجر Pinia (مثل `ProductCard`).
      plugins: [
        createTestVuetify(locale),
        createTestingPinia({ createSpy: vi.fn, stubActions: false }),
        ...(override.plugins ?? []),
      ],
      components: { ...baseComponents, ...(override.components ?? {}) },
      stubs: { NuxtLink: true, ...(override.stubs ?? {}) },
    },
  }

  return mount(component as never, {
    attachTo: document.body,
    ...combined,
  })
}