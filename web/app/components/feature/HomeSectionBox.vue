<template>
  <VContainer
    :max-width="'var(--shk-container-max-width)'"
    class="home-section"
  >
    <section class="home-box" :class="tone ? `home-box--${tone}` : undefined">
      <header v-if="title" class="home-box-head">
        <SectionHeading
          class="home-box-heading mb-0"
          :title="title"
          :subtitle="subtitle"
          :to="to"
          :label="label"
          :icon="tone ? (tone === 'coral' ? 'mdi-fire' : 'mdi-storefront-outline') : undefined"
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
    tone?: 'coral' | 'sky' | 'yellow' | 'sand' | 'mint'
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

.home-section { padding-block: 16px; }
.home-box { background: transparent; border: 0; border-radius: 0; padding: 0; box-shadow: none; }
.home-box[class*="home-box--"] { background: var(--section-tint); border-radius: 20px; padding: 16px; color: #00243C; }
.home-box--coral { --section-tint: var(--shk-joy-coral-tint, #FFECEB); --section-icon: var(--shk-joy-coral, #F2605C); }
.home-box--sky { --section-tint: var(--shk-joy-sky-tint, #E4F5FD); --section-icon: var(--shk-joy-sky, #29B0E8); }
.home-box--yellow { --section-tint: var(--shk-joy-yellow-tint, #FFF6DC); --section-icon: var(--shk-joy-yellow-ink, #B98500); }
.home-box--sand { --section-tint: var(--shk-joy-sand-tint, #F7EFE4); --section-icon: var(--shk-joy-sand, #C99A6B); }
.home-box--mint { --section-tint: var(--shk-joy-mint-tint, #E3F6EE); --section-icon: var(--shk-joy-mint, #2DB67C); }
.home-box-head { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; margin-bottom: 16px; }
.home-box-heading { flex: 1; min-width: 0; }
.home-box-aside { flex-shrink: 0; }
@media (max-width: 839.98px) {
 .home-section { padding-block: 12px; }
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
