<template>
  <div>
    <AdminPageHeader
      title="جولة في الموقع"
      subtitle="شرح المنصة للمالك: الأدوار، ودورك، وأين وصلنا، والقرارات المطلوبة."
      icon="mdi-compass-outline"
      color="primary"
    />

    <BaseAlert
      v-if="!canView"
      type="warning"
      title="وصول محدود"
      :text="'هذه الصفحة لمالك المنصة فقط.'"
      class="mb-4"
    />

    <!--
      الصفحة مستقلة بأنماطها وحركاتها، فتُعرض في iframe حتى لا تتصادم مع
      أنماط Vuetify. `srcdoc` يرث أصل الموقع، فمسارات `/images/tour/*` تعمل.
    -->
    <iframe
      v-else
      class="tour-frame"
      title="جولة في الموقع"
      :srcdoc="tourHtml"
      allow="clipboard-write"
    />
  </div>
</template>

<script setup lang="ts">
import { useAdmin } from '~/composables/useAdmin'
import tourHtml from '~/assets/admin-tour/tour.html?raw'

definePageMeta({ layout: 'admin', middleware: ['admin'] })

useHead({ title: 'جولة في الموقع — لوحة الإدارة' })

const { can } = useAdmin()

/* `roles.manage` لا يملكه إلا `super_admin`: الصفحة فيها قرارات المالك. */
const canView = can('roles.manage')
</script>

<style scoped>
.tour-frame {
  display: block;
  width: 100%;
  height: calc(100vh - 180px);
  min-height: 560px;
  border: 0;
  border-radius: 16px;
  background: #f2f5f9;
}
</style>
