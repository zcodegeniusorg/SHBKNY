
import type { DefineComponent, SlotsType } from 'vue'
type IslandComponent<T> = DefineComponent<{}, {refresh: () => Promise<void>}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, SlotsType<{ fallback: { error: unknown } }>> & T

type HydrationStrategies = {
  hydrateOnVisible?: IntersectionObserverInit | true
  hydrateOnIdle?: number | true
  hydrateOnInteraction?: keyof HTMLElementEventMap | Array<keyof HTMLElementEventMap> | true
  hydrateOnMediaQuery?: string
  hydrateAfter?: number
  hydrateWhen?: boolean
  hydrateNever?: true
}
type LazyComponent<T> = DefineComponent<HydrationStrategies, {}, {}, {}, {}, {}, {}, { hydrated: () => void }> & T

interface _GlobalComponents {
  AccountNav: typeof import("../../app/components/account/AccountNav.vue")['default']
  AddressCard: typeof import("../../app/components/account/AddressCard.vue")['default']
  AvatarUploader: typeof import("../../app/components/account/AvatarUploader.vue")['default']
  ProfileCard: typeof import("../../app/components/account/ProfileCard.vue")['default']
  StoreBannerForm: typeof import("../../app/components/account/StoreBannerForm.vue")['default']
  StoreBrandForm: typeof import("../../app/components/account/StoreBrandForm.vue")['default']
  StorePromoStripForm: typeof import("../../app/components/account/StorePromoStripForm.vue")['default']
  AdminChip: typeof import("../../app/components/admin/AdminChip.vue")['default']
  AdminPageHeader: typeof import("../../app/components/admin/AdminPageHeader.vue")['default']
  AdminStatCard: typeof import("../../app/components/admin/AdminStatCard.vue")['default']
  AuditLogTable: typeof import("../../app/components/admin/AuditLogTable.vue")['default']
  FeatureFlagToggle: typeof import("../../app/components/admin/FeatureFlagToggle.vue")['default']
  SettingsForm: typeof import("../../app/components/admin/SettingsForm.vue")['default']
  BaseAlert: typeof import("../../app/components/base/BaseAlert.vue")['default']
  BaseBadge: typeof import("../../app/components/base/BaseBadge.vue")['default']
  BaseButton: typeof import("../../app/components/base/BaseButton.vue")['default']
  BaseCard: typeof import("../../app/components/base/BaseCard.vue")['default']
  BaseDialog: typeof import("../../app/components/base/BaseDialog.vue")['default']
  BaseEmptyState: typeof import("../../app/components/base/BaseEmptyState.vue")['default']
  BaseErrorState: typeof import("../../app/components/base/BaseErrorState.vue")['default']
  BaseRating: typeof import("../../app/components/base/BaseRating.vue")['default']
  BaseSelect: typeof import("../../app/components/base/BaseSelect.vue")['default']
  BaseSkeleton: typeof import("../../app/components/base/BaseSkeleton.vue")['default']
  BaseTextField: typeof import("../../app/components/base/BaseTextField.vue")['default']
  GlobalLoader: typeof import("../../app/components/base/GlobalLoader.vue")['default']
  BannerSlide: typeof import("../../app/components/feature/BannerSlide.vue")['default']
  BannerSlideMedia: typeof import("../../app/components/feature/BannerSlideMedia.vue")['default']
  BannerSlider: typeof import("../../app/components/feature/BannerSlider.vue")['default']
  CartDrawer: typeof import("../../app/components/feature/CartDrawer.vue")['default']
  ConsentDialog: typeof import("../../app/components/feature/ConsentDialog.vue")['default']
  HomeBestSellers: typeof import("../../app/components/feature/HomeBestSellers.vue")['default']
  HomeBrandsRow: typeof import("../../app/components/feature/HomeBrandsRow.vue")['default']
  HomeCategoryStrip: typeof import("../../app/components/feature/HomeCategoryStrip.vue")['default']
  HomeCountdown: typeof import("../../app/components/feature/HomeCountdown.vue")['default']
  HomeDealsSection: typeof import("../../app/components/feature/HomeDealsSection.vue")['default']
  HomeFeatures: typeof import("../../app/components/feature/HomeFeatures.vue")['default']
  HomeHero: typeof import("../../app/components/feature/HomeHero.vue")['default']
  HomeProductShelf: typeof import("../../app/components/feature/HomeProductShelf.vue")['default']
  HomeSectionBox: typeof import("../../app/components/feature/HomeSectionBox.vue")['default']
  HomeStoresGrid: typeof import("../../app/components/feature/HomeStoresGrid.vue")['default']
  HomeWideBanner: typeof import("../../app/components/feature/HomeWideBanner.vue")['default']
  HorizontalScroller: typeof import("../../app/components/feature/HorizontalScroller.vue")['default']
  MerchantProductForm: typeof import("../../app/components/feature/MerchantProductForm.vue")['default']
  ProductCard: typeof import("../../app/components/feature/ProductCard.vue")['default']
  ProductRelatedSection: typeof import("../../app/components/feature/ProductRelatedSection.vue")['default']
  PromoStripBar: typeof import("../../app/components/feature/PromoStripBar.vue")['default']
  SectionHeading: typeof import("../../app/components/feature/SectionHeading.vue")['default']
  StoreCard: typeof import("../../app/components/feature/StoreCard.vue")['default']
  StoreForm: typeof import("../../app/components/feature/StoreForm.vue")['default']
  TheFooter: typeof import("../../app/components/feature/TheFooter.vue")['default']
  NuxtWelcome: typeof import("../../node_modules/nuxt/dist/app/components/welcome.vue")['default']
  NuxtLayout: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-layout")['default']
  NuxtErrorBoundary: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
  ClientOnly: typeof import("../../node_modules/nuxt/dist/app/components/client-only")['default']
  DevOnly: typeof import("../../node_modules/nuxt/dist/app/components/dev-only")['default']
  ServerPlaceholder: typeof import("../../node_modules/nuxt/dist/app/components/server-placeholder")['default']
  NuxtLink: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-link")['default']
  NuxtLoadingIndicator: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
  NuxtTime: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
  NuxtRouteAnnouncer: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
  NuxtAnnouncer: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-announcer")['default']
  NuxtImg: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']
  NuxtPicture: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']
  NuxtPage: typeof import("../../node_modules/nuxt/dist/pages/runtime/page")['default']
  NoScript: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['NoScript']
  Link: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Link']
  Base: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Base']
  Title: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Title']
  Meta: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Meta']
  Style: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Style']
  Head: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Head']
  Html: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Html']
  Body: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Body']
  NuxtIsland: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-island")['default']
  LazyAccountNav: LazyComponent<typeof import("../../app/components/account/AccountNav.vue")['default']>
  LazyAddressCard: LazyComponent<typeof import("../../app/components/account/AddressCard.vue")['default']>
  LazyAvatarUploader: LazyComponent<typeof import("../../app/components/account/AvatarUploader.vue")['default']>
  LazyProfileCard: LazyComponent<typeof import("../../app/components/account/ProfileCard.vue")['default']>
  LazyStoreBannerForm: LazyComponent<typeof import("../../app/components/account/StoreBannerForm.vue")['default']>
  LazyStoreBrandForm: LazyComponent<typeof import("../../app/components/account/StoreBrandForm.vue")['default']>
  LazyStorePromoStripForm: LazyComponent<typeof import("../../app/components/account/StorePromoStripForm.vue")['default']>
  LazyAdminChip: LazyComponent<typeof import("../../app/components/admin/AdminChip.vue")['default']>
  LazyAdminPageHeader: LazyComponent<typeof import("../../app/components/admin/AdminPageHeader.vue")['default']>
  LazyAdminStatCard: LazyComponent<typeof import("../../app/components/admin/AdminStatCard.vue")['default']>
  LazyAuditLogTable: LazyComponent<typeof import("../../app/components/admin/AuditLogTable.vue")['default']>
  LazyFeatureFlagToggle: LazyComponent<typeof import("../../app/components/admin/FeatureFlagToggle.vue")['default']>
  LazySettingsForm: LazyComponent<typeof import("../../app/components/admin/SettingsForm.vue")['default']>
  LazyBaseAlert: LazyComponent<typeof import("../../app/components/base/BaseAlert.vue")['default']>
  LazyBaseBadge: LazyComponent<typeof import("../../app/components/base/BaseBadge.vue")['default']>
  LazyBaseButton: LazyComponent<typeof import("../../app/components/base/BaseButton.vue")['default']>
  LazyBaseCard: LazyComponent<typeof import("../../app/components/base/BaseCard.vue")['default']>
  LazyBaseDialog: LazyComponent<typeof import("../../app/components/base/BaseDialog.vue")['default']>
  LazyBaseEmptyState: LazyComponent<typeof import("../../app/components/base/BaseEmptyState.vue")['default']>
  LazyBaseErrorState: LazyComponent<typeof import("../../app/components/base/BaseErrorState.vue")['default']>
  LazyBaseRating: LazyComponent<typeof import("../../app/components/base/BaseRating.vue")['default']>
  LazyBaseSelect: LazyComponent<typeof import("../../app/components/base/BaseSelect.vue")['default']>
  LazyBaseSkeleton: LazyComponent<typeof import("../../app/components/base/BaseSkeleton.vue")['default']>
  LazyBaseTextField: LazyComponent<typeof import("../../app/components/base/BaseTextField.vue")['default']>
  LazyGlobalLoader: LazyComponent<typeof import("../../app/components/base/GlobalLoader.vue")['default']>
  LazyBannerSlide: LazyComponent<typeof import("../../app/components/feature/BannerSlide.vue")['default']>
  LazyBannerSlideMedia: LazyComponent<typeof import("../../app/components/feature/BannerSlideMedia.vue")['default']>
  LazyBannerSlider: LazyComponent<typeof import("../../app/components/feature/BannerSlider.vue")['default']>
  LazyCartDrawer: LazyComponent<typeof import("../../app/components/feature/CartDrawer.vue")['default']>
  LazyConsentDialog: LazyComponent<typeof import("../../app/components/feature/ConsentDialog.vue")['default']>
  LazyHomeBestSellers: LazyComponent<typeof import("../../app/components/feature/HomeBestSellers.vue")['default']>
  LazyHomeBrandsRow: LazyComponent<typeof import("../../app/components/feature/HomeBrandsRow.vue")['default']>
  LazyHomeCategoryStrip: LazyComponent<typeof import("../../app/components/feature/HomeCategoryStrip.vue")['default']>
  LazyHomeCountdown: LazyComponent<typeof import("../../app/components/feature/HomeCountdown.vue")['default']>
  LazyHomeDealsSection: LazyComponent<typeof import("../../app/components/feature/HomeDealsSection.vue")['default']>
  LazyHomeFeatures: LazyComponent<typeof import("../../app/components/feature/HomeFeatures.vue")['default']>
  LazyHomeHero: LazyComponent<typeof import("../../app/components/feature/HomeHero.vue")['default']>
  LazyHomeProductShelf: LazyComponent<typeof import("../../app/components/feature/HomeProductShelf.vue")['default']>
  LazyHomeSectionBox: LazyComponent<typeof import("../../app/components/feature/HomeSectionBox.vue")['default']>
  LazyHomeStoresGrid: LazyComponent<typeof import("../../app/components/feature/HomeStoresGrid.vue")['default']>
  LazyHomeWideBanner: LazyComponent<typeof import("../../app/components/feature/HomeWideBanner.vue")['default']>
  LazyHorizontalScroller: LazyComponent<typeof import("../../app/components/feature/HorizontalScroller.vue")['default']>
  LazyMerchantProductForm: LazyComponent<typeof import("../../app/components/feature/MerchantProductForm.vue")['default']>
  LazyProductCard: LazyComponent<typeof import("../../app/components/feature/ProductCard.vue")['default']>
  LazyProductRelatedSection: LazyComponent<typeof import("../../app/components/feature/ProductRelatedSection.vue")['default']>
  LazyPromoStripBar: LazyComponent<typeof import("../../app/components/feature/PromoStripBar.vue")['default']>
  LazySectionHeading: LazyComponent<typeof import("../../app/components/feature/SectionHeading.vue")['default']>
  LazyStoreCard: LazyComponent<typeof import("../../app/components/feature/StoreCard.vue")['default']>
  LazyStoreForm: LazyComponent<typeof import("../../app/components/feature/StoreForm.vue")['default']>
  LazyTheFooter: LazyComponent<typeof import("../../app/components/feature/TheFooter.vue")['default']>
  LazyNuxtWelcome: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/welcome.vue")['default']>
  LazyNuxtLayout: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
  LazyNuxtErrorBoundary: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
  LazyClientOnly: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/client-only")['default']>
  LazyDevOnly: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/dev-only")['default']>
  LazyServerPlaceholder: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/server-placeholder")['default']>
  LazyNuxtLink: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-link")['default']>
  LazyNuxtLoadingIndicator: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
  LazyNuxtTime: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
  LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
  LazyNuxtAnnouncer: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-announcer")['default']>
  LazyNuxtImg: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']>
  LazyNuxtPicture: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']>
  LazyNuxtPage: LazyComponent<typeof import("../../node_modules/nuxt/dist/pages/runtime/page")['default']>
  LazyNoScript: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['NoScript']>
  LazyLink: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Link']>
  LazyBase: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Base']>
  LazyTitle: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Title']>
  LazyMeta: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Meta']>
  LazyStyle: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Style']>
  LazyHead: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Head']>
  LazyHtml: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Html']>
  LazyBody: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Body']>
  LazyNuxtIsland: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-island")['default']>
}

declare module 'vue' {
  export interface GlobalComponents extends _GlobalComponents { }
}

export {}
