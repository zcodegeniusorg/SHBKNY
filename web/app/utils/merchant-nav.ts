export interface MerchantNavItem { label: string; to: string; icon: string }

export const MERCHANT_NAV_ITEMS: MerchantNavItem[] = [
  { label: 'نظرة عامة', to: '/account/store', icon: 'mdi-store-outline' },
  { label: 'الطلبات', to: '/account/store/orders', icon: 'mdi-clipboard-text-outline' },
  { label: 'المنتجات', to: '/account/store/products', icon: 'mdi-package-variant-closed' },
  { label: 'حملات المشاهير', to: '/account/store/campaigns', icon: 'mdi-bullhorn-outline' },
  { label: 'مؤثري المتجر', to: '/account/store/influencers', icon: 'mdi-account-star-outline' },
  { label: 'بانرات المتجر', to: '/account/store/banners', icon: 'mdi-image-multiple-outline' },
  { label: 'شرائط الترويج', to: '/account/store/promo-strips', icon: 'mdi-message-badge-outline' },
  { label: 'علاماتي التجارية', to: '/account/store/brands', icon: 'mdi-tag-heart-outline' },
  { label: 'مالية المتجر', to: '/account/store/finance', icon: 'mdi-cash-multiple' },
  { label: 'تقرير الربح', to: '/account/store/profit', icon: 'mdi-chart-line' },
  { label: 'المحاسبة', to: '/account/store/accounting', icon: 'mdi-book-open-variant' },
  { label: 'الكوبونات', to: '/account/store/coupons', icon: 'mdi-ticket-percent' },
  { label: 'التقييمات', to: '/account/store/reviews', icon: 'mdi-star-outline' },
  { label: 'فريق المتجر', to: '/account/store/team', icon: 'mdi-account-group-outline' },
  { label: 'تعديل جماعي', to: '/account/store/products/bulk', icon: 'mdi-table-edit' },
  { label: 'فواتير المتجر', to: '/account/store/invoices', icon: 'mdi-file-document-outline' },
  { label: 'مرتجعات المتجر', to: '/account/store/returns', icon: 'mdi-undo-variant' },
  { label: 'باقات واشتراكات', to: '/account/store/subscription', icon: 'mdi-palette-swatch' },
  { label: 'الشحن والدفع', to: '/account/store/shipping-payments', icon: 'mdi-truck-delivery-outline' },
  { label: 'إعدادات المتجر', to: '/account/store/settings', icon: 'mdi-store-cog-outline' },
]
