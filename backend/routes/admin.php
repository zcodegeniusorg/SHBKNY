<?php

use App\Domain\Admin\Http\Controllers\AdminAuditController;
use App\Domain\Products\Http\Controllers\AdminProductController;
use App\Domain\Accounting\Http\Controllers\AccountingController;
use App\Domain\Finance\Http\Controllers\ProfitReportController;
use App\Domain\Admin\Http\Controllers\AdminDashboardController;
use App\Domain\Admin\Http\Controllers\AdminFeatureFlagController;
use App\Domain\Admin\Http\Controllers\AdminLegalPageController;
use App\Domain\Admin\Http\Controllers\AdminSettingController;
use App\Domain\Admin\Http\Controllers\AdminUserController;
use App\Domain\Billing\Http\Controllers\AdminInvoiceController;
use App\Domain\Checkout\Http\Controllers\AdminOrderController;
use App\Domain\Catalog\Http\Controllers\AdminBrandController;
use App\Domain\Catalog\Http\Controllers\AdminCategoryController;
use App\Domain\Content\Http\Controllers\AdminBannerController;
use App\Domain\Content\Http\Controllers\AdminHomeSectionController;
use App\Domain\Content\Http\Controllers\AdminPromoStripController;
use App\Domain\Content\Http\Controllers\AdminSiteBrandingController;
use App\Domain\Developer\Http\Controllers\AdminDevPlanController;
use App\Domain\Finance\Http\Controllers\AdminWithdrawalController;
use App\Domain\Influencers\Http\Controllers\AdminInfluencerController;
use App\Domain\Marketing\Http\Controllers\AdminCouponController;
use App\Domain\Moderation\Http\Controllers\AdminReportController;
use App\Domain\Packages\Http\Controllers\AdminPackageController;
use App\Domain\Returns\Http\Controllers\AdminReturnController;
use App\Domain\Stores\Http\Controllers\AdminStoreController;
use App\Domain\Users\Http\Controllers\PermissionController;
use App\Domain\Users\Http\Controllers\RoleController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth:sanctum')->prefix('admin')->group(function () {
    Route::get('roles', [RoleController::class, 'index'])
        ->middleware('permission:roles.view,sanctum')
        ->name('admin.roles.index');
    Route::post('roles', [RoleController::class, 'store'])
        ->middleware('permission:roles.manage,sanctum')
        ->name('admin.roles.store');
    Route::put('roles/{role}', [RoleController::class, 'update'])
        ->middleware('permission:roles.manage,sanctum')
        ->name('admin.roles.update');
    Route::delete('roles/{role}', [RoleController::class, 'destroy'])
        ->middleware('permission:roles.manage,sanctum')
        ->name('admin.roles.destroy');

    Route::get('permissions', [PermissionController::class, 'index'])
        ->middleware('permission:permissions.view,sanctum')
        ->name('admin.permissions.index');

    Route::get('users', [AdminUserController::class, 'index'])
        ->middleware('permission:users.view,sanctum')
        ->name('admin.users.index');
    Route::get('users/{user}', [AdminUserController::class, 'show'])
        ->middleware('permission:users.view,sanctum')
        ->name('admin.users.show');
    Route::post('users', [AdminUserController::class, 'store'])
        ->middleware('permission:users.manage,sanctum')
        ->name('admin.users.store');
    Route::put('users/{user}', [AdminUserController::class, 'update'])
        ->middleware('permission:users.manage,sanctum')
        ->name('admin.users.update');

    Route::post('users/{user}/suspend', [AdminUserController::class, 'suspend'])
        ->middleware('permission:users.manage,sanctum')
        ->name('admin.users.suspend');
    Route::post('users/{user}/reactivate', [AdminUserController::class, 'reactivate'])
        ->middleware('permission:users.manage,sanctum')
        ->name('admin.users.reactivate');
    Route::post('users/{user}/password', [AdminUserController::class, 'resetPassword'])
        ->middleware('permission:users.manage,sanctum')
        ->name('admin.users.password');
    Route::delete('users/{user}', [AdminUserController::class, 'destroy'])
        ->middleware('permission:users.manage,sanctum')
        ->name('admin.users.destroy');

    Route::get('audit-logs', [AdminAuditController::class, 'index'])
        ->middleware('permission:audit.view,sanctum')
        ->name('admin.audit-logs.index');

    Route::get('settings', [AdminSettingController::class, 'index'])
        ->middleware('permission:settings.view,sanctum')
        ->name('admin.settings.index');
    Route::put('settings', [AdminSettingController::class, 'update'])
        ->middleware('permission:settings.manage,sanctum')
        ->name('admin.settings.update');
    Route::get('site-branding', [AdminSiteBrandingController::class, 'show'])
        ->middleware('permission:settings.view,sanctum')
        ->name('admin.site-branding.show');
    Route::put('site-branding', [AdminSiteBrandingController::class, 'update'])
        ->middleware('permission:settings.manage,sanctum')
        ->name('admin.site-branding.update');

    Route::get('feature-flags', [AdminFeatureFlagController::class, 'index'])
        ->middleware('permission:feature_flags.view,sanctum')
        ->name('admin.feature-flags.index');
    Route::put('feature-flags', [AdminFeatureFlagController::class, 'update'])
        ->middleware('permission:feature_flags.manage,sanctum')
        ->name('admin.feature-flags.update');

    Route::get('legal-pages', [AdminLegalPageController::class, 'index'])
        ->middleware('permission:legal_pages.view,sanctum')
        ->name('admin.legal-pages.index');
    Route::put('legal-pages', [AdminLegalPageController::class, 'update'])
        ->middleware('permission:legal_pages.manage,sanctum')
        ->name('admin.legal-pages.update');

    Route::get('home-sections', [AdminHomeSectionController::class, 'index'])
        ->middleware('permission:home_sections.view,sanctum')
        ->name('admin.home-sections.index');
    Route::post('home-sections', [AdminHomeSectionController::class, 'store'])
        ->middleware('permission:home_sections.manage,sanctum')
        ->name('admin.home-sections.store');
    Route::put('home-sections/{section}', [AdminHomeSectionController::class, 'update'])
        ->middleware('permission:home_sections.manage,sanctum')
        ->name('admin.home-sections.update');
    Route::delete('home-sections/{section}', [AdminHomeSectionController::class, 'destroy'])
        ->middleware('permission:home_sections.manage,sanctum')
        ->name('admin.home-sections.destroy');

    Route::get('banners', [AdminBannerController::class, 'index'])
        ->middleware('permission:home_sections.view,sanctum')
        ->name('admin.banners.index');
    Route::post('banners', [AdminBannerController::class, 'store'])
        ->middleware('permission:home_sections.manage,sanctum')
        ->name('admin.banners.store');
    Route::put('banners/{banner}', [AdminBannerController::class, 'update'])
        ->middleware('permission:home_sections.manage,sanctum')
        ->name('admin.banners.update');
    Route::post('banners/{banner}/duplicate', [AdminBannerController::class, 'duplicate'])
        ->middleware('permission:home_sections.manage,sanctum')
        ->name('admin.banners.duplicate');
    Route::delete('banners/{banner}', [AdminBannerController::class, 'destroy'])
        ->middleware('permission:home_sections.manage,sanctum')
        ->name('admin.banners.destroy');

    Route::get('promo-strips', [AdminPromoStripController::class, 'index'])
        ->middleware('permission:home_sections.view,sanctum')
        ->name('admin.promo-strips.index');
    Route::post('promo-strips', [AdminPromoStripController::class, 'store'])
        ->middleware('permission:home_sections.manage,sanctum')
        ->name('admin.promo-strips.store');
    Route::put('promo-strips/{promoStrip}', [AdminPromoStripController::class, 'update'])
        ->middleware('permission:home_sections.manage,sanctum')
        ->name('admin.promo-strips.update');
    Route::post('promo-strips/{promoStrip}/duplicate', [AdminPromoStripController::class, 'duplicate'])
        ->middleware('permission:home_sections.manage,sanctum')
        ->name('admin.promo-strips.duplicate');
    Route::delete('promo-strips/{promoStrip}', [AdminPromoStripController::class, 'destroy'])
        ->middleware('permission:home_sections.manage,sanctum')
        ->name('admin.promo-strips.destroy');

    Route::get('reports', [AdminReportController::class, 'index'])
        ->middleware('permission:moderation.manage,sanctum')
        ->name('admin.reports.index');
    Route::get('reports/{report}', [AdminReportController::class, 'show'])
        ->middleware('permission:moderation.manage,sanctum')
        ->name('admin.reports.show');
    Route::patch('reports/{report}', [AdminReportController::class, 'update'])
        ->middleware('permission:moderation.manage,sanctum')
        ->name('admin.reports.update');

    Route::get('dashboard/summary', [AdminDashboardController::class, 'summary'])
        ->middleware('permission:reports.manage,sanctum')
        ->name('admin.dashboard.summary');

    Route::get('dashboard/stats', [AdminDashboardController::class, 'stats'])
        ->middleware('permission:reports.manage,sanctum')
        ->name('admin.dashboard.stats');

    Route::get('categories', [AdminCategoryController::class, 'index'])
        ->middleware('permission:catalog.view,sanctum')
        ->name('admin.categories.index');
    Route::post('categories', [AdminCategoryController::class, 'store'])
        ->middleware('permission:catalog.manage,sanctum')
        ->name('admin.categories.store');
    Route::put('categories/{category}', [AdminCategoryController::class, 'update'])
        ->middleware('permission:catalog.manage,sanctum')
        ->name('admin.categories.update');
    Route::delete('categories/{category}', [AdminCategoryController::class, 'destroy'])
        ->middleware('permission:catalog.manage,sanctum')
        ->name('admin.categories.destroy');

    Route::get('brands', [AdminBrandController::class, 'index'])
        ->middleware('permission:catalog.view,sanctum')
        ->name('admin.brands.index');
    Route::post('brands', [AdminBrandController::class, 'store'])
        ->middleware('permission:catalog.manage,sanctum')
        ->name('admin.brands.store');
    Route::put('brands/{brand}', [AdminBrandController::class, 'update'])
        ->middleware('permission:catalog.manage,sanctum')
        ->name('admin.brands.update');
    Route::post('brands/{brand}/duplicate', [AdminBrandController::class, 'duplicate'])
        ->middleware('permission:catalog.manage,sanctum')
        ->name('admin.brands.duplicate');
    Route::delete('brands/{brand}', [AdminBrandController::class, 'destroy'])
        ->middleware('permission:catalog.manage,sanctum')
        ->name('admin.brands.destroy');

    Route::get('products', [AdminProductController::class, 'index'])
        ->middleware('permission:products.view,sanctum')->name('admin.products.index');
    Route::post('products/bulk', [AdminProductController::class, 'bulk'])
        ->middleware('permission:products.manage,sanctum')->name('admin.products.bulk');
    Route::get('products/{product}', [AdminProductController::class, 'show'])
        ->middleware('permission:products.view,sanctum')->name('admin.products.show');
    Route::put('products/{product}', [AdminProductController::class, 'update'])
        ->middleware('permission:products.manage,sanctum')->name('admin.products.update');
    Route::post('products/{product}/hide', [AdminProductController::class, 'hide'])
        ->middleware('permission:products.manage,sanctum')->name('admin.products.hide');
    Route::post('products/{product}/unhide', [AdminProductController::class, 'unhide'])
        ->middleware('permission:products.manage,sanctum')->name('admin.products.unhide');
    Route::post('products/{product}/restore', [AdminProductController::class, 'restore'])
        ->middleware('permission:products.manage,sanctum')->name('admin.products.restore');
    Route::delete('products/{product}', [AdminProductController::class, 'destroy'])
        ->middleware('permission:products.manage,sanctum')->name('admin.products.destroy');

    Route::get('commission', [\App\Domain\Finance\Http\Controllers\AdminCommissionController::class, 'index'])
        ->middleware('permission:settings.view,sanctum')->name('admin.commission.index');
    Route::get('commission/switches', [\App\Domain\Finance\Http\Controllers\AdminCommissionController::class, 'switches'])
        ->middleware('permission:settings.view,sanctum')->name('admin.commission.switches');
    Route::put('commission/switches', [\App\Domain\Finance\Http\Controllers\AdminCommissionController::class, 'updateSwitches'])
        ->middleware('permission:settings.manage,sanctum')->name('admin.commission.switches.update');
    Route::post('commission/held/reject', [\App\Domain\Finance\Http\Controllers\AdminCommissionController::class, 'rejectHeld'])
        ->middleware('permission:settings.manage,sanctum')->name('admin.commission.held.reject');
    Route::put('commission/default', [\App\Domain\Finance\Http\Controllers\AdminCommissionController::class, 'updateDefault'])
        ->middleware('permission:settings.manage,sanctum')->name('admin.commission.default');
    Route::put('commission/stores/{store}', [\App\Domain\Finance\Http\Controllers\AdminCommissionController::class, 'updateStore'])
        ->middleware('permission:settings.manage,sanctum')->name('admin.commission.store');
    Route::get('accounting/journals', [AccountingController::class, 'journals'])
        ->middleware('permission:accounting.view,sanctum')->name('admin.accounting.journals');
    Route::get('accounting/trial-balance', [AccountingController::class, 'trialBalance'])
        ->middleware('permission:accounting.view,sanctum')->name('admin.accounting.trial-balance');
    Route::get('accounting/income-statement', [AccountingController::class, 'incomeStatement'])
        ->middleware('permission:accounting.view,sanctum')->name('admin.accounting.income-statement');
    Route::get('accounting/accounts/{account}/ledger', [AccountingController::class, 'ledger'])
        ->whereNumber('account')->middleware('permission:accounting.view,sanctum')->name('admin.accounting.ledger');
    Route::post('accounting/manual-entry', [AccountingController::class, 'manual'])
        ->middleware('permission:accounting.manage,sanctum')->name('admin.accounting.manual');
    Route::post('accounting/courier-remittance', [AccountingController::class, 'remittance'])
        ->middleware('permission:accounting.manage,sanctum')->name('admin.accounting.remittance');

    Route::get('profit-report', [ProfitReportController::class, 'admin'])
        ->middleware('permission:finance.view,sanctum')->name('admin.profit-report');

    Route::get('stores', [AdminStoreController::class, 'index'])
        ->middleware('permission:stores.view,sanctum')
        ->name('admin.stores.index');
    Route::get('stores/{store}', [AdminStoreController::class, 'show'])
        ->middleware('permission:stores.view,sanctum')
        ->name('admin.stores.show');
    Route::patch('stores/{store}', [AdminStoreController::class, 'update'])
        ->middleware('permission:stores.manage,sanctum')
        ->name('admin.stores.update');
    Route::put('stores/{store}', [AdminStoreController::class, 'edit'])
        ->middleware('permission:stores.manage,sanctum')
        ->name('admin.stores.edit');
    Route::post('stores/{store}/reject', [AdminStoreController::class, 'reject'])
        ->middleware('permission:stores.manage,sanctum')
        ->name('admin.stores.reject');
    Route::post('stores/{store}/owner', [AdminStoreController::class, 'changeOwner'])
        ->middleware('permission:stores.manage,sanctum')
        ->name('admin.stores.owner');
    Route::delete('stores/{store}', [AdminStoreController::class, 'destroy'])
        ->middleware('permission:stores.manage,sanctum')
        ->name('admin.stores.destroy');
    Route::patch('stores/{store}/banners', [AdminStoreController::class, 'updateBanners'])
        ->middleware('permission:stores.manage,sanctum')
        ->name('admin.stores.banners.update');
    Route::post('stores/{store}/duplicate', [AdminStoreController::class, 'duplicate'])
        ->middleware('permission:stores.manage,sanctum')
        ->name('admin.stores.duplicate');

    /* ---------------------------------------------------------------------
     * Platform influencer curation (scope 5.1 — section 48).
     * `index` بلا scopeVisible: الأدمن يرى المخفيّ والموقوف.
     * ------------------------------------------------------------------- */
    Route::get('influencers', [AdminInfluencerController::class, 'index'])
        ->middleware('permission:influencers.view,sanctum')
        ->name('admin.influencers.index');
    Route::post('influencers', [AdminInfluencerController::class, 'store'])
        ->middleware('permission:influencers.manage,sanctum')
        ->name('admin.influencers.store');
    Route::get('influencers/users/search', [AdminInfluencerController::class, 'searchUsers'])
        ->middleware('permission:influencers.manage,sanctum')
        ->name('admin.influencers.users.search');
    Route::post('influencers/users', [AdminInfluencerController::class, 'createUser'])
        ->middleware('permission:influencers.manage,sanctum')
        ->name('admin.influencers.users.create');
    Route::get('influencers/{influencer:public_id}', [AdminInfluencerController::class, 'show'])
        ->middleware('permission:influencers.view,sanctum')
        ->name('admin.influencers.show');
    /* تعديل حقول الملف — بيانات العرض، لا قرار عرض (`curate` أدناه). */
    Route::put('influencers/{influencer:public_id}', [AdminInfluencerController::class, 'update'])
        ->middleware('permission:influencers.manage,sanctum')
        ->name('admin.influencers.update');
    Route::patch('influencers/{influencer:public_id}', [AdminInfluencerController::class, 'curate'])
        ->middleware('permission:influencers.manage,sanctum')
        ->name('admin.influencers.curate');
    Route::post('influencers/{influencer:public_id}/review', [AdminInfluencerController::class, 'review'])
        ->middleware('permission:influencers.manage,sanctum')
        ->name('admin.influencers.review');

    /* ---------------------------------------------------------------------
     * Finance (S1) — طلبات السحب: موافقة/دفع/رفض.
     * ------------------------------------------------------------------- */
    Route::get('withdrawals', [AdminWithdrawalController::class, 'index'])
        ->middleware('permission:finance.view,sanctum')
        ->name('admin.withdrawals.index');
    Route::post('withdrawals/{withdrawal}/approve', [AdminWithdrawalController::class, 'approve'])
        ->middleware('permission:finance.manage,sanctum')
        ->name('admin.withdrawals.approve');
    Route::post('withdrawals/{withdrawal}/reject', [AdminWithdrawalController::class, 'reject'])
        ->middleware('permission:finance.manage,sanctum')
        ->name('admin.withdrawals.reject');

    /* ---------------------------------------------------------------------
     * Orders — إدارة الطلبات (قائمة، تفاصيل، حالة، إلغاء، استرداد، ملاحظات).
     * ------------------------------------------------------------------- */
    Route::get('orders', [AdminOrderController::class, 'index'])
        ->middleware('permission:orders.view,sanctum')
        ->name('admin.orders.index');
    Route::get('orders/{order}', [AdminOrderController::class, 'show'])
        ->whereNumber('order')
        ->middleware('permission:orders.view,sanctum')
        ->name('admin.orders.show');
    Route::post('orders/{order}/notes', [AdminOrderController::class, 'addNote'])
        ->whereNumber('order')
        ->middleware('permission:orders.manage,sanctum')
        ->name('admin.orders.notes.store');
    Route::post('sub-orders/{sub_order}/transition', [AdminOrderController::class, 'transition'])
        ->whereNumber('sub_order')
        ->middleware('permission:orders.manage,sanctum')
        ->name('admin.sub-orders.transition');
    Route::post('sub-orders/{sub_order}/cod-collected', [AdminOrderController::class, 'collectCod'])
        ->whereNumber('sub_order')
        ->middleware('permission:orders.manage,sanctum')
        ->name('admin.sub-orders.cod-collected');
    Route::post('sub-orders/{sub_order}/cancel', [AdminOrderController::class, 'cancel'])
        ->whereNumber('sub_order')
        ->middleware('permission:orders.manage,sanctum')
        ->name('admin.sub-orders.cancel');
    Route::post('sub-orders/{sub_order}/refund', [AdminOrderController::class, 'refund'])
        ->whereNumber('sub_order')
        ->middleware('permission:orders.manage,sanctum')
        ->name('admin.sub-orders.refund');

    /* S4 — الفواتير وإشعارات الدائن (أدمن). */
    Route::get('invoices', [AdminInvoiceController::class, 'index'])
        ->middleware('permission:invoices.view,sanctum')
        ->name('admin.invoices.index');
    Route::get('invoices/{invoice}', [AdminInvoiceController::class, 'show'])
        ->middleware('permission:invoices.view,sanctum')
        ->name('admin.invoices.show');
    Route::get('invoices/{invoice}/pdf', [AdminInvoiceController::class, 'pdf'])
        ->middleware('permission:invoices.view,sanctum')
        ->name('admin.invoices.pdf');
    Route::get('credit-notes', [AdminInvoiceController::class, 'creditNotes'])
        ->middleware('permission:invoices.view,sanctum')
        ->name('admin.credit-notes.index');
    Route::get('credit-notes/{credit_note}/pdf', [AdminInvoiceController::class, 'creditNotePdf'])
        ->middleware('permission:invoices.view,sanctum')
        ->name('admin.credit-notes.pdf');

    /* S5 — المرتجعات (أدمن، إشراف). */
    Route::get('returns', [AdminReturnController::class, 'index'])
        ->middleware('permission:returns.view,sanctum')
        ->name('admin.returns.index');
    Route::get('returns/{return_request}', [AdminReturnController::class, 'show'])
        ->middleware('permission:returns.view,sanctum')
        ->name('admin.returns.show');
    Route::post('returns/{return_request}/approve', [AdminReturnController::class, 'approve'])
        ->middleware('permission:returns.manage,sanctum')
        ->name('admin.returns.approve');
    Route::post('returns/{return_request}/reject', [AdminReturnController::class, 'reject'])
        ->middleware('permission:returns.manage,sanctum')
        ->name('admin.returns.reject');

    /* ---------------------------------------------------------------------
     * Coupons (S2) — عرض/إدارة كوبونات المنصة.
     * ------------------------------------------------------------------- */
    Route::get('coupons', [AdminCouponController::class, 'index'])
        ->middleware('permission:coupons.view,sanctum')
        ->name('admin.coupons.index');
    Route::get('coupons/{coupon}', [AdminCouponController::class, 'show'])
        ->middleware('permission:coupons.view,sanctum')
        ->name('admin.coupons.show');
    Route::post('coupons', [AdminCouponController::class, 'store'])
        ->middleware('permission:coupons.manage,sanctum')
        ->name('admin.coupons.store');
    Route::put('coupons/{coupon}', [AdminCouponController::class, 'update'])
        ->middleware('permission:coupons.manage,sanctum')
        ->name('admin.coupons.update');
    Route::post('coupons/{coupon}/toggle', [AdminCouponController::class, 'toggle'])
        ->middleware('permission:coupons.manage,sanctum')
        ->name('admin.coupons.toggle');
    Route::delete('coupons/{coupon}', [AdminCouponController::class, 'destroy'])
        ->middleware('permission:coupons.manage,sanctum')
        ->name('admin.coupons.destroy');

    /* S10 — الباقات والاشتراكات (أدمن). */
    Route::get('subscriptions/switch', [AdminPackageController::class, 'switchStatus'])
        ->middleware('permission:packages.view,sanctum')
        ->name('admin.subscriptions.switch.show');
    Route::put('subscriptions/switch', [AdminPackageController::class, 'setSwitch'])
        ->middleware('permission:packages.manage,sanctum')
        ->name('admin.subscriptions.switch.update');
    Route::get('packages', [AdminPackageController::class, 'index'])
        ->middleware('permission:packages.view,sanctum')
        ->name('admin.packages.index');
    Route::post('packages', [AdminPackageController::class, 'store'])
        ->middleware('permission:packages.manage,sanctum')
        ->name('admin.packages.store');
    Route::put('packages/{package}', [AdminPackageController::class, 'update'])
        ->middleware('permission:packages.manage,sanctum')
        ->name('admin.packages.update');
    Route::delete('packages/{package}', [AdminPackageController::class, 'destroy'])
        ->middleware('permission:packages.manage,sanctum')
        ->name('admin.packages.destroy');

    /* ---- خطة التطوير (دور developer فقط — dev_plans.*) ---- */

    Route::get('dev-plans', [AdminDevPlanController::class, 'index'])
        ->middleware('permission:dev_plans.view,sanctum')
        ->name('admin.dev-plans.index');
    Route::patch('dev-plans/scopes/{scope}', [AdminDevPlanController::class, 'updateScope'])
        ->middleware('permission:dev_plans.manage,sanctum')
        ->name('admin.dev-plans.scopes.update');
    Route::patch('dev-plans/items/{item}', [AdminDevPlanController::class, 'updateItem'])
        ->middleware('permission:dev_plans.manage,sanctum')
        ->name('admin.dev-plans.items.update');
    /* issue محلي فقط: لا endpoint يقرأ أو يكتب GitHub. */
    Route::post('dev-plans/issues', [AdminDevPlanController::class, 'storeIssue'])
        ->middleware('permission:dev_plans.manage,sanctum')
        ->name('admin.dev-plans.issues.store');
    /* إنهاء/إعادة فتح — يعدّل local_status فقط ويبقى case GitHub كما استورد. */
    Route::patch('dev-plans/issues/{issue}', [AdminDevPlanController::class, 'updateIssue'])
        ->middleware('permission:dev_plans.manage,sanctum')
        ->name('admin.dev-plans.issues.update');
});
