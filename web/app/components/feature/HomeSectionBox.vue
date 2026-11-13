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
        />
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
 * كان كل قسم يكرّر بطاقة الـCSS بنفسه (`.home-deals` لغيره) فاختلفت
 * الحدود والزوايا والظلال، وكرّر `index.vue` عرض `VContainer` + `section-block`.
 * هذا المكوّن هو المصدر الوحيد للصندوق والتباعد.
 *
 * يبقى خارج الصندوق عمدًا: شريط الترويج، الـHero، والبانر العريض.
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
  padding-top: var(--shk-space-5xl);
  padding-bottom: var(--shk-space-5xl);
}

/* فاصل خفيف بين الأقسام */
.home-section + .home-section {
  border-top: 1px solid rgba(0, 36, 60, 0.05);
}

.home-box {
  background: #ffffff;
  border: 1px solid rgba(0, 36, 60, 0.05);
  border-radius: 24px;
  padding: 2rem 2rem 1.5rem;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.03);
  overflow: visible;
}

.home-box-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--shk-space-md);
  flex-wrap: wrap;
  margin-bottom: 1.75rem;
}

.home-box-aside {
  flex-shrink: 0;
}

/* يملأ العنوان عرض الصندوق كله حتى يستقر زر "عرض المزيد" في أقصى طرف صفه */
.home-box-heading {
  flex: 1;
  min-width: 0;
}

@media (max-width: 600px) {
  .home-section {
    padding-top: var(--shk-space-3xl);
    padding-bottom: var(--shk-space-3xl);
  }

  .home-box {
    padding: var(--shk-space-md) var(--shk-space-sm);
  }
}
@media (max-width: 839.98px) {
  .home-box-head { flex-direction: column; align-items: stretch; }
  .home-box-heading, .home-box-aside { width: 100%; }
}
</style>

<style>
/* ─── موحّد عبر كل الأقسام (unscoped عمدًا) ───
   محتوى الـslot يُصرَّف في نطاق الأب، فـ`scoped` في `HomeSectionBox` لا يصل
   إليه. لذا يُعرَّف عرض البطاقة في كتلة عامة من ملف واحد ليضمن 210px في كل
   قسم بدل تكراره — كان 240px في `index.vue` و168px في `HomeDealsSection`. */
.home-box-item {
  flex-shrink: 0;
  width: var(--shk-home-card-width, 230px);
  height: 100%;
}

@media (max-width: 600px) {
  .home-box-item {
    width: var(--shk-home-card-width-mobile, 180px);
  }
}
</style>
