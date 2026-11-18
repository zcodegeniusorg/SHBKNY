<template>
  <VContainer
    :max-width="'var(--shk-container-max-width)'"
    class="home-section"
  >
    <section class="home-box">
      <header v-if="title" class="home-box-head">
        <SectionHeading
          class="home-box-heading mb-0"
          :title="title"
          :subtitle="subtitle"
          :to="to"
          :label="label"
        >
          <template v-if="$slots.icon" #icon><slot name="icon" /></template>
        </SectionHeading>
        <div v-if="$slots.aside" class="home-box-aside">
          <slot name="aside" />
        </div>
      </header>

      <slot />
    </section>
  </VContainer>
</template>

<script setup lang="ts">
/**
 * الصندوق الموحّد لكل أقسام الصفحة الرئيسية.
 *
 * يبقى خارج الصندوق عمدًا: شريط الترويج، الـHero، شريط التصنيفات، والبانرات.
 */
withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    to?: string
    label?: string
  }>(),
  {
    title: undefined,
    subtitle: undefined,
    to: undefined,
    label: 'عرض الكل',
  },
)

defineOptions({ name: 'HomeSectionBox' })
</script>

<style scoped>
.home-section {
  padding-top: var(--shk-space-3xl);
  padding-bottom: var(--shk-space-3xl);
}

.home-box {
  background: transparent;
  border: none;
  border-radius: 0;
  padding: 0;
  box-shadow: none;
}

/* رأس القسم: العنوان + «عرض الكل» */
.home-box-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--shk-space-md);
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

.home-box-aside {
  flex-shrink: 0;
}

/* يملأ العنوان عرض الصندوق كله حتى يستقر زر «عرض المزيد» في أقصى طرف صفه */
.home-box-heading {
  flex: 1;
  min-width: 0;
}

@media (max-width: 600px) {
  .home-section {
    padding-top: var(--shk-space-2xl);
    padding-bottom: var(--shk-space-2xl);
  }
}
</style>

<style>
/* ─── موحّد عبر كل الأقسام (unscoped عمدًا) ───
   محتوى الـslot يُصرَّف في نطاق الأب، فـ`scoped` في `HomeSectionBox` لا يصل
   إليه. لذا يُعرَّف عرض البطاقة في كتلة عامة من ملف واحد. */
.home-box-item {
  flex-shrink: 0;
  width: var(--shk-home-card-width, 210px);
  height: 100%;
}

@media (max-width: 600px) {
  .home-box-item {
    width: var(--shk-home-card-width-mobile, 165px);
  }
}
</style>
