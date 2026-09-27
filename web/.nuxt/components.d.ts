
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


export const AccountNav: typeof import("../app/components/account/AccountNav.vue")['default']
export const AddressCard: typeof import("../app/components/account/AddressCard.vue")['default']
export const AvatarUploader: typeof import("../app/components/account/AvatarUploader.vue")['default']
export const ProfileCard: typeof import("../app/components/account/ProfileCard.vue")['default']
export const StoreBannerForm: typeof import("../app/components/account/StoreBannerForm.vue")['default']
export const StoreBrandForm: typeof import("../app/components/account/StoreBrandForm.vue")['default']
export const StorePromoStripForm: typeof import("../app/components/account/StorePromoStripForm.vue")['default']
export const AdminChip: typeof import("../app/components/admin/AdminChip.vue")['default']
export const AdminPageHeader: typeof import("../app/components/admin/AdminPageHeader.vue")['default']
export const AdminStatCard: typeof import("../app/components/admin/AdminStatCard.vue")['default']
export const AuditLogTable: typeof import("../app/components/admin/AuditLogTable.vue")['default']
export const FeatureFlagToggle: typeof import("../app/components/admin/FeatureFlagToggle.vue")['default']
export const SettingsForm: typeof import("../app/components/admin/SettingsForm.vue")['default']
export const BaseAlert: typeof import("../app/components/base/BaseAlert.vue")['default']
export const BaseBadge: typeof import("../app/components/base/BaseBadge.vue")['default']
export const BaseButton: typeof import("../app/components/base/BaseButton.vue")['default']
export const BaseCard: typeof import("../app/components/base/BaseCard.vue")['default']
export const BaseDialog: typeof import("../app/components/base/BaseDialog.vue")['default']
export const BaseEmptyState: typeof import("../app/components/base/BaseEmptyState.vue")['default']
export const BaseErrorState: typeof import("../app/components/base/BaseErrorState.vue")['default']
export const BaseRating: typeof import("../app/components/base/BaseRating.vue")['default']
export const BaseSelect: typeof import("../app/components/base/BaseSelect.vue")['default']
export const BaseSkeleton: typeof import("../app/components/base/BaseSkeleton.vue")['default']
export const BaseTextField: typeof import("../app/components/base/BaseTextField.vue")['default']
export const GlobalLoader: typeof import("../app/components/base/GlobalLoader.vue")['default']
export const BannerSlide: typeof import("../app/components/feature/BannerSlide.vue")['default']
export const BannerSlideMedia: typeof import("../app/components/feature/BannerSlideMedia.vue")['default']
export const BannerSlider: typeof import("../app/components/feature/BannerSlider.vue")['default']
export const CartDrawer: typeof import("../app/components/feature/CartDrawer.vue")['default']
export const ConsentDialog: typeof import("../app/components/feature/ConsentDialog.vue")['default']
export const HomeBestSellers: typeof import("../app/components/feature/HomeBestSellers.vue")['default']
export const HomeBrandsRow: typeof import("../app/components/feature/HomeBrandsRow.vue")['default']
export const HomeCategoryStrip: typeof import("../app/components/feature/HomeCategoryStrip.vue")['default']
export const HomeCountdown: typeof import("../app/components/feature/HomeCountdown.vue")['default']
export const HomeDealsSection: typeof import("../app/components/feature/HomeDealsSection.vue")['default']
export const HomeFeatures: typeof import("../app/components/feature/HomeFeatures.vue")['default']
export const HomeHero: typeof import("../app/components/feature/HomeHero.vue")['default']
export const HomeProductShelf: typeof import("../app/components/feature/HomeProductShelf.vue")['default']
export const HomeSectionBox: typeof import("../app/components/feature/HomeSectionBox.vue")['default']
export const HomeStoresGrid: typeof import("../app/components/feature/HomeStoresGrid.vue")['default']
export const HomeWideBanner: typeof import("../app/components/feature/HomeWideBanner.vue")['default']
export const HorizontalScroller: typeof import("../app/components/feature/HorizontalScroller.vue")['default']
export const MerchantProductForm: typeof import("../app/components/feature/MerchantProductForm.vue")['default']
export const ProductCard: typeof import("../app/components/feature/ProductCard.vue")['default']
export const ProductRelatedSection: typeof import("../app/components/feature/ProductRelatedSection.vue")['default']
export const PromoStripBar: typeof import("../app/components/feature/PromoStripBar.vue")['default']
export const SectionHeading: typeof import("../app/components/feature/SectionHeading.vue")['default']
export const StoreCard: typeof import("../app/components/feature/StoreCard.vue")['default']
export const StoreForm: typeof import("../app/components/feature/StoreForm.vue")['default']
export const TheFooter: typeof import("../app/components/feature/TheFooter.vue")['default']
export const NuxtWelcome: typeof import("../node_modules/nuxt/dist/app/components/welcome.vue")['default']
export const NuxtLayout: typeof import("../node_modules/nuxt/dist/app/components/nuxt-layout")['default']
export const NuxtErrorBoundary: typeof import("../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
export const ClientOnly: typeof import("../node_modules/nuxt/dist/app/components/client-only")['default']
export const DevOnly: typeof import("../node_modules/nuxt/dist/app/components/dev-only")['default']
export const ServerPlaceholder: typeof import("../node_modules/nuxt/dist/app/components/server-placeholder")['default']
export const NuxtLink: typeof import("../node_modules/nuxt/dist/app/components/nuxt-link")['default']
export const NuxtLoadingIndicator: typeof import("../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
export const NuxtTime: typeof import("../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
export const NuxtRouteAnnouncer: typeof import("../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
export const NuxtAnnouncer: typeof import("../node_modules/nuxt/dist/app/components/nuxt-announcer")['default']
export const NuxtImg: typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']
export const NuxtPicture: typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']
export const NuxtPage: typeof import("../node_modules/nuxt/dist/pages/runtime/page")['default']
export const NoScript: typeof import("../node_modules/nuxt/dist/head/runtime/components")['NoScript']
export const Link: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Link']
export const Base: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Base']
export const Title: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Title']
export const Meta: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Meta']
export const Style: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Style']
export const Head: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Head']
export const Html: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Html']
export const Body: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Body']
export const NuxtIsland: typeof import("../node_modules/nuxt/dist/app/components/nuxt-island")['default']
export const LazyAccountNav: LazyComponent<typeof import("../app/components/account/AccountNav.vue")['default']>
export const LazyAddressCard: LazyComponent<typeof import("../app/components/account/AddressCard.vue")['default']>
export const LazyAvatarUploader: LazyComponent<typeof import("../app/components/account/AvatarUploader.vue")['default']>
export const LazyProfileCard: LazyComponent<typeof import("../app/components/account/ProfileCard.vue")['default']>
export const LazyStoreBannerForm: LazyComponent<typeof import("../app/components/account/StoreBannerForm.vue")['default']>
export const LazyStoreBrandForm: LazyComponent<typeof import("../app/components/account/StoreBrandForm.vue")['default']>
export const LazyStorePromoStripForm: LazyComponent<typeof import("../app/components/account/StorePromoStripForm.vue")['default']>
export const LazyAdminChip: LazyComponent<typeof import("../app/components/admin/AdminChip.vue")['default']>
export const LazyAdminPageHeader: LazyComponent<typeof import("../app/components/admin/AdminPageHeader.vue")['default']>
export const LazyAdminStatCard: LazyComponent<typeof import("../app/components/admin/AdminStatCard.vue")['default']>
export const LazyAuditLogTable: LazyComponent<typeof import("../app/components/admin/AuditLogTable.vue")['default']>
export const LazyFeatureFlagToggle: LazyComponent<typeof import("../app/components/admin/FeatureFlagToggle.vue")['default']>
export const LazySettingsForm: LazyComponent<typeof import("../app/components/admin/SettingsForm.vue")['default']>
export const LazyBaseAlert: LazyComponent<typeof import("../app/components/base/BaseAlert.vue")['default']>
export const LazyBaseBadge: LazyComponent<typeof import("../app/components/base/BaseBadge.vue")['default']>
export const LazyBaseButton: LazyComponent<typeof import("../app/components/base/BaseButton.vue")['default']>
export const LazyBaseCard: LazyComponent<typeof import("../app/components/base/BaseCard.vue")['default']>
export const LazyBaseDialog: LazyComponent<typeof import("../app/components/base/BaseDialog.vue")['default']>
export const LazyBaseEmptyState: LazyComponent<typeof import("../app/components/base/BaseEmptyState.vue")['default']>
export const LazyBaseErrorState: LazyComponent<typeof import("../app/components/base/BaseErrorState.vue")['default']>
export const LazyBaseRating: LazyComponent<typeof import("../app/components/base/BaseRating.vue")['default']>
export const LazyBaseSelect: LazyComponent<typeof import("../app/components/base/BaseSelect.vue")['default']>
export const LazyBaseSkeleton: LazyComponent<typeof import("../app/components/base/BaseSkeleton.vue")['default']>
export const LazyBaseTextField: LazyComponent<typeof import("../app/components/base/BaseTextField.vue")['default']>
export const LazyGlobalLoader: LazyComponent<typeof import("../app/components/base/GlobalLoader.vue")['default']>
export const LazyBannerSlide: LazyComponent<typeof import("../app/components/feature/BannerSlide.vue")['default']>
export const LazyBannerSlideMedia: LazyComponent<typeof import("../app/components/feature/BannerSlideMedia.vue")['default']>
export const LazyBannerSlider: LazyComponent<typeof import("../app/components/feature/BannerSlider.vue")['default']>
export const LazyCartDrawer: LazyComponent<typeof import("../app/components/feature/CartDrawer.vue")['default']>
export const LazyConsentDialog: LazyComponent<typeof import("../app/components/feature/ConsentDialog.vue")['default']>
export const LazyHomeBestSellers: LazyComponent<typeof import("../app/components/feature/HomeBestSellers.vue")['default']>
export const LazyHomeBrandsRow: LazyComponent<typeof import("../app/components/feature/HomeBrandsRow.vue")['default']>
export const LazyHomeCategoryStrip: LazyComponent<typeof import("../app/components/feature/HomeCategoryStrip.vue")['default']>
export const LazyHomeCountdown: LazyComponent<typeof import("../app/components/feature/HomeCountdown.vue")['default']>
export const LazyHomeDealsSection: LazyComponent<typeof import("../app/components/feature/HomeDealsSection.vue")['default']>
export const LazyHomeFeatures: LazyComponent<typeof import("../app/components/feature/HomeFeatures.vue")['default']>
export const LazyHomeHero: LazyComponent<typeof import("../app/components/feature/HomeHero.vue")['default']>
export const LazyHomeProductShelf: LazyComponent<typeof import("../app/components/feature/HomeProductShelf.vue")['default']>
export const LazyHomeSectionBox: LazyComponent<typeof import("../app/components/feature/HomeSectionBox.vue")['default']>
export const LazyHomeStoresGrid: LazyComponent<typeof import("../app/components/feature/HomeStoresGrid.vue")['default']>
export const LazyHomeWideBanner: LazyComponent<typeof import("../app/components/feature/HomeWideBanner.vue")['default']>
export const LazyHorizontalScroller: LazyComponent<typeof import("../app/components/feature/HorizontalScroller.vue")['default']>
export const LazyMerchantProductForm: LazyComponent<typeof import("../app/components/feature/MerchantProductForm.vue")['default']>
export const LazyProductCard: LazyComponent<typeof import("../app/components/feature/ProductCard.vue")['default']>
export const LazyProductRelatedSection: LazyComponent<typeof import("../app/components/feature/ProductRelatedSection.vue")['default']>
export const LazyPromoStripBar: LazyComponent<typeof import("../app/components/feature/PromoStripBar.vue")['default']>
export const LazySectionHeading: LazyComponent<typeof import("../app/components/feature/SectionHeading.vue")['default']>
export const LazyStoreCard: LazyComponent<typeof import("../app/components/feature/StoreCard.vue")['default']>
export const LazyStoreForm: LazyComponent<typeof import("../app/components/feature/StoreForm.vue")['default']>
export const LazyTheFooter: LazyComponent<typeof import("../app/components/feature/TheFooter.vue")['default']>
export const LazyNuxtWelcome: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/welcome.vue")['default']>
export const LazyNuxtLayout: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
export const LazyNuxtErrorBoundary: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
export const LazyClientOnly: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/client-only")['default']>
export const LazyDevOnly: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/dev-only")['default']>
export const LazyServerPlaceholder: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/server-placeholder")['default']>
export const LazyNuxtLink: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-link")['default']>
export const LazyNuxtLoadingIndicator: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
export const LazyNuxtTime: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
export const LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
export const LazyNuxtAnnouncer: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-announcer")['default']>
export const LazyNuxtImg: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']>
export const LazyNuxtPicture: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']>
export const LazyNuxtPage: LazyComponent<typeof import("../node_modules/nuxt/dist/pages/runtime/page")['default']>
export const LazyNoScript: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['NoScript']>
export const LazyLink: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Link']>
export const LazyBase: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Base']>
export const LazyTitle: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Title']>
export const LazyMeta: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Meta']>
export const LazyStyle: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Style']>
export const LazyHead: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Head']>
export const LazyHtml: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Html']>
export const LazyBody: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Body']>
export const LazyNuxtIsland: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-island")['default']>

export const componentNames: string[]
