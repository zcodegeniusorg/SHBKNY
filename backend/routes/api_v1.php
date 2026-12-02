<?php

use App\Domain\Analytics\Http\Controllers\AnalyticsController;
use App\Domain\Billing\Http\Controllers\InvoiceController;
use App\Domain\Billing\Http\Controllers\MerchantInvoiceController;
use App\Domain\Cart\Http\Controllers\CartController;
use App\Domain\Cart\Http\Controllers\CartPreviewController;
use App\Domain\Catalog\Http\Controllers\CategoryController;
use App\Domain\Catalog\Http\Controllers\MerchantBrandController;
use App\Domain\Checkout\Http\Controllers\MerchantOrderController;
use App\Domain\Checkout\Http\Controllers\OrderController;
use App\Domain\Content\Http\Controllers\HomeController;
use App\Domain\Content\Http\Controllers\LegalPageController;
use App\Domain\Content\Http\Controllers\MerchantBannerController;
use App\Domain\Content\Http\Controllers\MerchantPromoStripController;
use App\Domain\Content\Http\Controllers\PublicSettingsController;
use App\Domain\Content\Http\Controllers\ServicesController;
use App\Domain\Finance\Http\Controllers\FinanceController;
use App\Domain\Finance\Http\Controllers\WalletController;
use App\Domain\Identity\Http\Controllers\AuthController;
use App\Domain\Identity\Http\Controllers\ContactController;
use App\Domain\Identity\Http\Controllers\PasswordController;
use App\Domain\Influencers\Http\Controllers\InfluencerAccountController;
use App\Domain\Influencers\Http\Controllers\InfluencerCampaignController;
use App\Domain\Influencers\Http\Controllers\InfluencerCommissionController;
use App\Domain\Influencers\Http\Controllers\InfluencerTrackingLinkController;
use App\Domain\Influencers\Http\Controllers\MerchantCampaignController;
use App\Domain\Influencers\Http\Controllers\MerchantInfluencerController;
use App\Domain\Influencers\Http\Controllers\PublicInfluencerCampaignController;
use App\Domain\Influencers\Http\Controllers\PublicInfluencerController;
use App\Domain\Influencers\Http\Controllers\TrackingController;
use App\Domain\Loyalty\Http\Controllers\LoyaltyController;
use App\Domain\Moderation\Http\Controllers\ReportController;
use App\Domain\Notifications\Http\Controllers\NotificationController;
use App\Domain\Packages\Http\Controllers\PublicPackageController;
use App\Domain\Packages\Http\Controllers\SubscriptionController;
use App\Domain\Payments\Http\Controllers\PaymentWebhookController;
use App\Domain\Products\Http\Controllers\ProductController;
use App\Domain\Products\Http\Controllers\ProductReviewController;
use App\Domain\Products\Http\Controllers\StoreProductController;
use App\Domain\Returns\Http\Controllers\MerchantReturnController;
use App\Domain\Returns\Http\Controllers\ReturnController;
use App\Domain\Search\Http\Controllers\SearchController;
use App\Domain\Stores\Http\Controllers\MyStoreController;
use App\Domain\Stores\Http\Controllers\StoreController;
use App\Domain\Stores\Http\Controllers\StoreFollowerController;
use App\Domain\Stores\Http\Controllers\StoreReviewController;
use App\Domain\Users\Http\Controllers\AddressController;
use App\Domain\Users\Http\Controllers\ConsentController;
use App\Domain\Users\Http\Controllers\PermissionController;
use App\Domain\Users\Http\Controllers\ProfileController;
use App\Domain\Users\Http\Controllers\RoleController;
use App\Http\Controllers\HealthController;
use Illuminate\Support\Facades\Route;

Route::get('health', HealthController::class);

Route::post('cart/preview', CartPreviewController::class)->middleware('throttle:60,1')->name('cart.preview');

Route::get('legal-pages', [LegalPageController::class, 'index'])->name('legal-pages.index');
Route::get('legal-pages/{key}', [LegalPageController::class, 'show'])->name('legal-pages.show');

Route::get('home', [HomeController::class, 'index'])->name('home.index');

Route::middleware('throttle:public')->get('services', [ServicesController::class, 'index'])->name('services.index');

Route::get('settings', [PublicSettingsController::class, 'index'])->name('settings.public');

/* S10 — باقات المتاجر (التعريفات من DB). */
Route::get('packages', [PublicPackageController::class, 'index'])->name('packages.index');

/* -------------------------------------------------------------------------
 * S3 — Webhook بوابة الدفع (سرية) — توقيع HMAC إلزامي، لا مصادقة عادية.
 * ------------------------------------------------------------------------ */

Route::post('payments/webhooks/{gateway}', [PaymentWebhookController::class, 'handle'])
    ->name('payments.webhook');

/* -------------------------------------------------------------------------
 * Analytics events (scope 1.10) — public collector, rate-limited, async job.
 * ------------------------------------------------------------------------ */

Route::middleware('throttle:analytics')->post('analytics/collect', [AnalyticsController::class, 'collect'])
    ->name('analytics.collect');

Route::get('stores', [StoreController::class, 'index'])->name('stores.index');
Route::get('stores/{slug}/redirect', [StoreController::class, 'redirect'])->name('stores.redirect');
Route::get('stores/{slug}', [StoreController::class, 'show'])->name('stores.show');
Route::get('stores/{slug}/reviews', [StoreReviewController::class, 'index'])->name('stores.reviews.index');

Route::middleware('throttle:public')->group(function () {
    Route::get('products', [ProductController::class, 'index'])->name('products.index');
    Route::get('products/{product:public_id}', [ProductController::class, 'show'])->name('products.show');
    Route::get('products/{product:public_id}/related', [ProductController::class, 'related'])->name('products.related');
    Route::get('products/{product:public_id}/reviews', [ProductReviewController::class, 'index'])->name('products.reviews.index');
});

/* -------------------------------------------------------------------------
 * Influencer marketplace (scope 5.1 — sections 44/50/63).
 *
 * عامّ بلا مصادقة: قرار صريح. الرابط بالـusername لا بالمعرّف الرقمي،
 * والاسم القديم يُوجَّه 301 بدل 404 [63/13].
 * ------------------------------------------------------------------------ */

Route::middleware('throttle:public')->group(function () {
    Route::get('influencers', [PublicInfluencerController::class, 'index'])->name('influencers.index');
    Route::get('influencers/{username}', [PublicInfluencerController::class, 'show'])->name('influencers.show');

    // Public Campaigns
    Route::get('influencer-campaigns', [PublicInfluencerCampaignController::class, 'index'])->name('influencer-campaigns.index');

    // Tracking
    Route::get('track/{code}', [TrackingController::class, 'track'])->name('tracking.track');
});

/* -------------------------------------------------------------------------
 * Catalog + Search (scope 1.8) — public search, categories tree/browse,
 * suggestions, search logs/history/popular.
 * ------------------------------------------------------------------------ */

Route::middleware('throttle:search')->group(function () {
    Route::get('search', [SearchController::class, 'index'])->name('search.index');
    Route::get('search/suggest', [SearchController::class, 'suggest'])->name('search.suggest');
});

Route::get('categories', [CategoryController::class, 'index'])->name('categories.index');
Route::get('categories/{slug}', [CategoryController::class, 'show'])->name('categories.show');

/* -------------------------------------------------------------------------
 * Identity (scope 1.4) — public endpoints are rate-limited by the named
 * limiters defined in RouteServiceProvider (auth / otp).
 * ------------------------------------------------------------------------ */

Route::middleware('throttle:auth')->group(function () {
    Route::post('auth/register', [AuthController::class, 'register'])->name('auth.register');
    Route::post('auth/login', [AuthController::class, 'login'])->name('auth.login');
    Route::post('auth/forgot-password', [PasswordController::class, 'forgot'])->name('auth.forgot-password');
    Route::post('auth/reset-password', [PasswordController::class, 'reset'])->name('auth.reset-password');
});

Route::middleware('throttle:otp')->group(function () {
    Route::post('auth/otp/verify', [AuthController::class, 'verifyOtp'])->name('auth.otp.verify');
    Route::post('auth/otp/resend', [AuthController::class, 'resendOtp'])->name('auth.otp.resend');
});

Route::middleware('auth:sanctum')->group(function () {
    Route::post('auth/logout', [AuthController::class, 'logout'])->name('auth.logout');
    Route::get('auth/me', [AuthController::class, 'me'])->name('auth.me');
    Route::get('auth/sessions', [AuthController::class, 'sessions'])->name('auth.sessions');
    Route::post('auth/change-password', [PasswordController::class, 'change'])->name('auth.change-password');
    Route::post('auth/update-phone', [ContactController::class, 'updatePhone'])->name('auth.update-phone');
    Route::post('auth/update-email', [ContactController::class, 'updateEmail'])->name('auth.update-email');
});

/* -------------------------------------------------------------------------
 * Users (scope 1.5) — profile, avatar, addresses, consents + admin roles.
 * ------------------------------------------------------------------------ */

Route::middleware('auth:sanctum')->group(function () {
    Route::get('profile', [ProfileController::class, 'show'])->name('profile.show');
    Route::put('profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::post('profile/avatar', [ProfileController::class, 'uploadAvatar'])->name('profile.avatar.upload');
    Route::delete('profile/avatar', [ProfileController::class, 'deleteAvatar'])->name('profile.avatar.delete');

    Route::get('profile/addresses', [AddressController::class, 'index'])->name('profile.addresses.index');
    Route::post('profile/addresses', [AddressController::class, 'store'])->name('profile.addresses.store');
    Route::put('profile/addresses/{address}', [AddressController::class, 'update'])->name('profile.addresses.update');
    Route::delete('profile/addresses/{address}', [AddressController::class, 'destroy'])->name('profile.addresses.destroy');

    Route::get('profile/consents', [ConsentController::class, 'index'])->name('profile.consents.index');
    Route::get('profile/consents/required', [ConsentController::class, 'required'])->name('profile.consents.required');
    Route::post('profile/consents', [ConsentController::class, 'store'])->name('profile.consents.store');

    Route::get('search/history', [SearchController::class, 'history'])->name('search.history');
    Route::get('search/popular', [SearchController::class, 'popular'])->name('search.popular');

    Route::get('reports', [ReportController::class, 'index'])->name('reports.index');
    Route::post('reports', [ReportController::class, 'store'])->name('reports.store');

    Route::get('account/store', [MyStoreController::class, 'show'])->name('account.store.show');
    Route::get('account/store/{store}/accounting/journals', [\App\Domain\Accounting\Http\Controllers\AccountingController::class, 'journals'])->name('account.store.accounting.journals');
    Route::get('account/store/{store}/accounting/trial-balance', [\App\Domain\Accounting\Http\Controllers\AccountingController::class, 'trialBalance'])->name('account.store.accounting.trial-balance');
    Route::get('account/store/{store}/accounting/income-statement', [\App\Domain\Accounting\Http\Controllers\AccountingController::class, 'incomeStatement'])->name('account.store.accounting.income-statement');
    Route::get('account/store/{store}/accounting/accounts/{account}/ledger', [\App\Domain\Accounting\Http\Controllers\AccountingController::class, 'ledger'])->whereNumber('account')->name('account.store.accounting.ledger');
    Route::get('account/store/{store}/coupons', [\App\Domain\Marketing\Http\Controllers\MerchantCouponController::class, 'index'])->name('account.store.coupons.index');
    Route::post('account/store/{store}/coupons', [\App\Domain\Marketing\Http\Controllers\MerchantCouponController::class, 'store'])->name('account.store.coupons.store');
    Route::put('account/store/{store}/coupons/{coupon}', [\App\Domain\Marketing\Http\Controllers\MerchantCouponController::class, 'update'])->whereNumber('coupon')->name('account.store.coupons.update');
    Route::post('account/store/{store}/coupons/{coupon}/toggle', [\App\Domain\Marketing\Http\Controllers\MerchantCouponController::class, 'toggle'])->whereNumber('coupon')->name('account.store.coupons.toggle');
    Route::delete('account/store/{store}/coupons/{coupon}', [\App\Domain\Marketing\Http\Controllers\MerchantCouponController::class, 'destroy'])->whereNumber('coupon')->name('account.store.coupons.destroy');
    Route::get('account/store/{store}/reviews', [\App\Domain\Products\Http\Controllers\MerchantReviewController::class, 'index'])->name('account.store.reviews.index');
    Route::put('account/store/{store}/reviews/{review}/reply', [\App\Domain\Products\Http\Controllers\MerchantReviewController::class, 'reply'])->whereNumber('review')->name('account.store.reviews.reply');
    Route::put('account/store/orders/{sub_order}/tracking', [\App\Domain\Checkout\Http\Controllers\MerchantOrderExtrasController::class, 'tracking'])->name('account.store.orders.tracking');
    Route::get('account/store/orders/{sub_order}/notes', [\App\Domain\Checkout\Http\Controllers\MerchantOrderExtrasController::class, 'notes'])->name('account.store.orders.notes');
    Route::post('account/store/orders/{sub_order}/notes', [\App\Domain\Checkout\Http\Controllers\MerchantOrderExtrasController::class, 'addNote'])->name('account.store.orders.notes.add');
    Route::get('account/store/{store}/shipping-rules', [\App\Domain\Stores\Http\Controllers\StoreCommerceSettingsController::class, 'showShipping'])->name('account.store.shipping-rules.show');
    Route::put('account/store/{store}/shipping-rules', [\App\Domain\Stores\Http\Controllers\StoreCommerceSettingsController::class, 'updateShipping'])->name('account.store.shipping-rules.update');
    Route::get('account/store/{store}/payment-settings', [\App\Domain\Stores\Http\Controllers\StoreCommerceSettingsController::class, 'showPayments'])->name('account.store.payment-settings.show');
    Route::put('account/store/{store}/payment-settings', [\App\Domain\Stores\Http\Controllers\StoreCommerceSettingsController::class, 'updatePayments'])->name('account.store.payment-settings.update');
    Route::get('account/store/{store}/team', [\App\Domain\Stores\Http\Controllers\StoreTeamController::class, 'index'])->name('account.store.team.index');
    Route::post('account/store/{store}/team', [\App\Domain\Stores\Http\Controllers\StoreTeamController::class, 'store'])->name('account.store.team.store');
    Route::delete('account/store/{store}/team/{member}', [\App\Domain\Stores\Http\Controllers\StoreTeamController::class, 'destroy'])->whereNumber('member')->name('account.store.team.destroy');
    Route::post('account/store/{store}/products-bulk', [\App\Domain\Products\Http\Controllers\StoreProductBulkController::class, 'update'])->name('account.store.products.bulk');
    Route::get('account/store/{store}/profit-report', [\App\Domain\Finance\Http\Controllers\ProfitReportController::class, 'store'])->name('account.store.profit-report');
    Route::get('account/store/{store}/stats', [MyStoreController::class, 'stats'])->name('account.store.stats.show');
    Route::post('account/store', [MyStoreController::class, 'store'])->name('account.store.create');
    Route::put('account/store/{store}', [MyStoreController::class, 'update'])->name('account.store.update');
    Route::get('account/store/{store}/sections', [MyStoreController::class, 'sections'])->name('account.store.sections.show');
    Route::put('account/store/{store}/sections', [MyStoreController::class, 'updateSections'])->name('account.store.sections.update');

    // Store follow/unfollow
    Route::post('stores/{slug}/follow', [StoreFollowerController::class, 'follow'])->name('stores.follow');
    Route::delete('stores/{slug}/follow', [StoreFollowerController::class, 'unfollow'])->name('stores.unfollow');

    // Product reviews (create/edit own review, delete own review)
    Route::post('products/{product:public_id}/reviews', [ProductReviewController::class, 'store'])->name('products.reviews.store');
    Route::delete('products/{product:public_id}/reviews', [ProductReviewController::class, 'destroy'])->name('products.reviews.destroy');

    // Store product management (scope 2.2)
    Route::middleware('throttle:store:medium')->group(function () {
        Route::get('account/store/products', [StoreProductController::class, 'index'])->name('account.store.products.index');
        Route::post('account/store/products', [StoreProductController::class, 'store'])->name('account.store.products.store');
        Route::get('account/store/products/{product}', [StoreProductController::class, 'show'])->name('account.store.products.show');
        Route::put('account/store/products/{product}', [StoreProductController::class, 'update'])->name('account.store.products.update');
        Route::delete('account/store/products/{product}', [StoreProductController::class, 'destroy'])->name('account.store.products.destroy');

        Route::post('account/store/products/{product}/copy', [StoreProductController::class, 'copy'])
            ->name('account.store.products.copy');
        Route::post('account/store/products/{product}/archive', [StoreProductController::class, 'archive'])
            ->name('account.store.products.archive');
        Route::post('account/store/products/{product}/restore', [StoreProductController::class, 'restore'])
            ->name('account.store.products.restore');
        Route::post('account/store/products/{product}/publish', [StoreProductController::class, 'publish'])
            ->name('account.store.products.publish');
        Route::put('account/store/products/{product}/stock', [StoreProductController::class, 'updateStock'])
            ->name('account.store.products.stock');
        Route::put('account/store/products/{product}/variants', [StoreProductController::class, 'updateVariants'])
            ->name('account.store.products.variants');

        Route::get('account/store/banners', [MerchantBannerController::class, 'index'])->name('account.store.banners.index');
        Route::post('account/store/banners', [MerchantBannerController::class, 'store'])->name('account.store.banners.store');
        Route::get('account/store/banners/{banner}', [MerchantBannerController::class, 'show'])->name('account.store.banners.show');
        Route::put('account/store/banners/{banner}', [MerchantBannerController::class, 'update'])->name('account.store.banners.update');
        Route::post('account/store/banners/{banner}/duplicate', [MerchantBannerController::class, 'duplicate'])->name('account.store.banners.duplicate');
        Route::delete('account/store/banners/{banner}', [MerchantBannerController::class, 'destroy'])->name('account.store.banners.destroy');

        Route::get('account/store/promo-strips', [MerchantPromoStripController::class, 'index'])->name('account.store.promo-strips.index');
        Route::post('account/store/promo-strips', [MerchantPromoStripController::class, 'store'])->name('account.store.promo-strips.store');
        Route::get('account/store/promo-strips/{promoStrip}', [MerchantPromoStripController::class, 'show'])->name('account.store.promo-strips.show');
        Route::put('account/store/promo-strips/{promoStrip}', [MerchantPromoStripController::class, 'update'])->name('account.store.promo-strips.update');
        Route::post('account/store/promo-strips/{promoStrip}/duplicate', [MerchantPromoStripController::class, 'duplicate'])->name('account.store.promo-strips.duplicate');
        Route::delete('account/store/promo-strips/{promoStrip}', [MerchantPromoStripController::class, 'destroy'])->name('account.store.promo-strips.destroy');

        Route::get('account/store/brands', [MerchantBrandController::class, 'index'])->name('account.store.brands.index');
        Route::post('account/store/brands', [MerchantBrandController::class, 'store'])->name('account.store.brands.store');
        Route::get('account/store/brands/{brand}', [MerchantBrandController::class, 'show'])->name('account.store.brands.show');
        Route::put('account/store/brands/{brand}', [MerchantBrandController::class, 'update'])->name('account.store.brands.update');
        Route::post('account/store/brands/{brand}/duplicate', [MerchantBrandController::class, 'duplicate'])->name('account.store.brands.duplicate');
        Route::delete('account/store/brands/{brand}', [MerchantBrandController::class, 'destroy'])->name('account.store.brands.destroy');
    });

    /* ---------------------------------------------------------------------
     * Influencer account (scope 5.1) — apply, own profile, claim.
     * `show` يعيد `null` لا 404: صفحة «كن مشهورًا» تحتاج التمييز.
     * ------------------------------------------------------------------- */
    Route::get('account/influencer', [InfluencerAccountController::class, 'show'])->name('account.influencer.show');
    Route::post('account/influencer', [InfluencerAccountController::class, 'store'])->name('account.influencer.store');
    Route::get('account/influencer/suggest-username', [InfluencerAccountController::class, 'suggestUsername'])
        ->name('account.influencer.suggest-username');
    Route::put('account/influencer/{influencer:public_id}', [InfluencerAccountController::class, 'update'])
        ->name('account.influencer.update');
    Route::post('account/influencer/{influencer:public_id}/claim', [InfluencerAccountController::class, 'claim'])
        ->name('account.influencer.claim');

    /* ---------------------------------------------------------------------
     * Merchant store-scoped influencer view (scope 5.1 — section 50).
     * التاجر يرى المشاهير الذين روّجوا لمتجره/منتجاته — عرض فقط، لا تعديل.
     * المصدر: TrackingLink — نفس ما يظهر في بطاقة المتجر والمنتج.
     * ------------------------------------------------------------------- */
    Route::middleware('throttle:store:medium')->group(function () {
        Route::get('account/store/{store}/influencers', [MerchantInfluencerController::class, 'index'])
            ->name('account.store.influencers.index');

        /* Campaigns (Merchant) */
        Route::get('account/store/{store}/campaigns', [MerchantCampaignController::class, 'index'])
            ->name('account.store.campaigns.index');
        Route::post('account/store/{store}/campaigns', [MerchantCampaignController::class, 'store'])
            ->name('account.store.campaigns.store');
        Route::get('account/store/{store}/campaigns/{campaign}', [MerchantCampaignController::class, 'show'])
            ->name('account.store.campaigns.show');
        Route::put('account/store/{store}/campaigns/{campaign}', [MerchantCampaignController::class, 'update'])
            ->name('account.store.campaigns.update');
        Route::post('account/store/{store}/campaigns/{campaign}/publish', [MerchantCampaignController::class, 'publish'])
            ->name('account.store.campaigns.publish');
        Route::delete('account/store/{store}/campaigns/{campaign}', [MerchantCampaignController::class, 'destroy'])
            ->name('account.store.campaigns.destroy');
    });

    /* Campaigns (Influencer) */
    Route::get('account/influencer/campaigns', [InfluencerCampaignController::class, 'index'])
        ->name('account.influencer.campaigns.index');
    Route::get('account/influencer/campaigns/{campaign}/products', [InfluencerCampaignController::class, 'products'])
        ->name('account.influencer.campaigns.products');
    Route::get('account/influencer/tracking-links', [InfluencerTrackingLinkController::class, 'index'])
        ->name('account.influencer.tracking-links.index');
    Route::post('account/influencer/tracking-links', [InfluencerTrackingLinkController::class, 'store'])
        ->name('account.influencer.tracking-links.store');
    Route::get('account/influencer/commissions', [InfluencerCommissionController::class, 'index'])
        ->name('account.influencer.commissions.index');

    Route::get('account/cart', [CartController::class, 'show'])->name('account.cart.show');
    Route::get('account/cart/coupon/preview', [CartController::class, 'previewCoupon'])->name('account.cart.coupon.preview');
    Route::post('account/cart/coupon', [CartController::class, 'applyCoupon'])->middleware('idempotency')->name('account.cart.coupon.apply');
    Route::delete('account/cart/coupon', [CartController::class, 'removeCoupon'])->middleware('idempotency')->name('account.cart.coupon.remove');
    Route::get('account/cart/count', [CartController::class, 'count'])->name('account.cart.count');
    Route::post('account/cart/items', [CartController::class, 'add'])->middleware('idempotency')->name('account.cart.items.store');
    Route::put('account/cart/items/{item}', [CartController::class, 'updateQuantity'])->middleware('idempotency')->name('account.cart.items.update');
    Route::delete('account/cart/items/{item}', [CartController::class, 'remove'])->middleware('idempotency')->name('account.cart.items.destroy');
    Route::delete('account/cart', [CartController::class, 'clear'])->middleware('idempotency')->name('account.cart.clear');

    Route::post('account/orders', [OrderController::class, 'store'])->middleware('idempotency:required')->name('account.orders.store');
    Route::get('account/orders', [OrderController::class, 'index'])->name('account.orders.index');
    Route::get('account/orders/{order}', [OrderController::class, 'show'])->name('account.orders.show');
    Route::post('account/orders/{order}/reorder', [OrderController::class, 'reorder'])->name('account.orders.reorder');
    Route::post('account/orders/{order}/cancel', [OrderController::class, 'cancel'])->middleware('idempotency')->name('account.orders.cancel');
    Route::post('account/orders/{order}/complete', [OrderController::class, 'complete'])->middleware('idempotency')->name('account.orders.complete');
    Route::post('account/orders/{order}/dispute', [OrderController::class, 'dispute'])->middleware('idempotency')->name('account.orders.dispute');

    /* Finance (S1) — wallet & ledger view + withdrawal requests. */
    Route::get('account/wallet', [WalletController::class, 'show'])->name('account.wallet.show');
    Route::get('account/wallet/transactions', [WalletController::class, 'transactions'])->name('account.wallet.transactions');

    Route::get('account/finance/store', [FinanceController::class, 'storeFinance'])->name('account.finance.store');
    Route::get('account/finance/store/transactions', [FinanceController::class, 'storeTransactions'])->name('account.finance.store.transactions');
    Route::get('account/finance/influencer', [FinanceController::class, 'influencerFinance'])->name('account.finance.influencer');
    Route::get('account/finance/influencer/transactions', [FinanceController::class, 'influencerTransactions'])->name('account.finance.influencer.transactions');
    Route::post('account/finance/store/{store}/withdrawals', [FinanceController::class, 'requestStoreWithdrawal'])->middleware('idempotency')->name('account.finance.store.withdrawals.store');
    Route::post('account/finance/influencer/withdrawals', [FinanceController::class, 'requestInfluencerWithdrawal'])->middleware('idempotency')->name('account.finance.influencer.withdrawals.store');

    Route::get('account/store/orders/export', [\App\Domain\Checkout\Http\Controllers\MerchantExportController::class, 'orders'])->name('account.store.orders.export');
    Route::get('account/finance/store/export', [\App\Domain\Checkout\Http\Controllers\MerchantExportController::class, 'finance'])->name('account.finance.store.export');
    Route::get('account/store/orders', [MerchantOrderController::class, 'index'])->name('account.store.orders.index');
    Route::get('account/store/orders/{sub_order}', [MerchantOrderController::class, 'show'])->name('account.store.orders.show');
    Route::post('account/store/orders/{sub_order}/transition', [MerchantOrderController::class, 'transition'])
        ->middleware('idempotency')
        ->name('account.store.orders.transition');
    Route::post('account/store/orders/{sub_order}/cod-collected', [MerchantOrderController::class, 'collectCod'])
        ->middleware('idempotency')
        ->name('account.store.orders.cod-collected');

    /* S4 — الفواتير (عميل + تاجر). */
    Route::get('account/invoices', [InvoiceController::class, 'index'])->name('account.invoices.index');
    Route::get('account/invoices/{invoice}', [InvoiceController::class, 'show'])->name('account.invoices.show');
    Route::get('account/invoices/{invoice}/pdf', [InvoiceController::class, 'pdf'])->name('account.invoices.pdf');
    Route::get('account/credit-notes', [InvoiceController::class, 'creditNotes'])->name('account.credit-notes.index');
    Route::get('account/credit-notes/{credit_note}/pdf', [InvoiceController::class, 'creditNotePdf'])->name('account.credit-notes.pdf');

    /* S9 — نقاط الولاء. */
    Route::get('account/loyalty', [LoyaltyController::class, 'show'])->name('account.loyalty.show');

    /* S10 — اشتراكات الباقات (تاجر). */
    Route::get('account/subscriptions', [SubscriptionController::class, 'index'])->name('account.subscriptions.index');
    Route::post('account/subscriptions', [SubscriptionController::class, 'subscribe'])->middleware('idempotency')->name('account.subscriptions.subscribe');
    Route::post('account/subscriptions/{subscription}/change', [SubscriptionController::class, 'change'])->middleware('idempotency')->name('account.subscriptions.change');
    Route::post('account/subscriptions/{subscription}/cancel', [SubscriptionController::class, 'cancel'])->middleware('idempotency')->name('account.subscriptions.cancel');
    Route::get('account/subscription-invoices', [SubscriptionController::class, 'invoices'])->name('account.subscription-invoices.index');

    /* S5 — المرتجعات (عميل). */
    Route::get('account/returns', [ReturnController::class, 'index'])->name('account.returns.index');
    Route::post('account/returns', [ReturnController::class, 'store'])->middleware('idempotency')->name('account.returns.store');
    Route::get('account/returns/{return_request}', [ReturnController::class, 'show'])->name('account.returns.show');

    /* S8 — الإشعارات. */
    Route::get('account/notifications', [NotificationController::class, 'index'])->name('account.notifications.index');
    Route::get('account/notifications/unread-count', [NotificationController::class, 'unreadCount'])->name('account.notifications.unread');
    Route::post('account/notifications/{notification}/read', [NotificationController::class, 'markRead'])->name('account.notifications.read');
    Route::post('account/notifications/read-all', [NotificationController::class, 'markAllRead'])->name('account.notifications.read-all');
    Route::get('account/notification-preferences', [NotificationController::class, 'preferences'])->name('account.notification-preferences.index');
    Route::put('account/notification-preferences', [NotificationController::class, 'updatePreferences'])->name('account.notification-preferences.update');
    Route::post('account/returns/{return_request}/cancel', [ReturnController::class, 'cancel'])->middleware('idempotency')->name('account.returns.cancel');

    Route::get('account/store/invoices', [MerchantInvoiceController::class, 'index'])->name('account.store.invoices.index');
    Route::get('account/store/invoices/{invoice}', [MerchantInvoiceController::class, 'show'])->name('account.store.invoices.show');
    Route::get('account/store/invoices/{invoice}/pdf', [MerchantInvoiceController::class, 'pdf'])->name('account.store.invoices.pdf');

    /* S5 — المرتجعات (تاجر). */
    Route::get('account/store/returns', [MerchantReturnController::class, 'index'])->name('account.store.returns.index');
    Route::get('account/store/returns/{return_request}', [MerchantReturnController::class, 'show'])->name('account.store.returns.show');
    Route::post('account/store/returns/{return_request}/approve', [MerchantReturnController::class, 'approve'])->middleware('idempotency')->name('account.store.returns.approve');
    Route::post('account/store/returns/{return_request}/reject', [MerchantReturnController::class, 'reject'])->middleware('idempotency')->name('account.store.returns.reject');

    Route::get('roles', [RoleController::class, 'index'])
        ->middleware('permission:roles.view,sanctum')
        ->name('roles.index');
    Route::get('permissions', [PermissionController::class, 'index'])
        ->middleware('permission:permissions.view,sanctum')
        ->name('permissions.index');
});
