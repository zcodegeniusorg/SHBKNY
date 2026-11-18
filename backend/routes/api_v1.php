<?php

use App\Domain\Analytics\Http\Controllers\AnalyticsController;
use App\Domain\Cart\Http\Controllers\CartController;
use App\Domain\Catalog\Http\Controllers\CategoryController;
use App\Domain\Catalog\Http\Controllers\MerchantBrandController;
use App\Domain\Checkout\Http\Controllers\MerchantOrderController;
use App\Domain\Checkout\Http\Controllers\OrderController;
use App\Domain\Content\Http\Controllers\HomeController;
use App\Domain\Content\Http\Controllers\LegalPageController;
use App\Domain\Content\Http\Controllers\MerchantBannerController;
use App\Domain\Content\Http\Controllers\MerchantPromoStripController;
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
use App\Domain\Moderation\Http\Controllers\ReportController;
use App\Domain\Products\Http\Controllers\ProductController;
use App\Domain\Products\Http\Controllers\ProductReviewController;
use App\Domain\Products\Http\Controllers\StoreProductController;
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

Route::get('legal-pages', [LegalPageController::class, 'index'])->name('legal-pages.index');
Route::get('legal-pages/{key}', [LegalPageController::class, 'show'])->name('legal-pages.show');

Route::get('home', [HomeController::class, 'index'])->name('home.index');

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
    Route::get('account/cart/count', [CartController::class, 'count'])->name('account.cart.count');
    Route::post('account/cart/items', [CartController::class, 'add'])->middleware('idempotency')->name('account.cart.items.store');
    Route::put('account/cart/items/{item}', [CartController::class, 'updateQuantity'])->middleware('idempotency')->name('account.cart.items.update');
    Route::delete('account/cart/items/{item}', [CartController::class, 'remove'])->middleware('idempotency')->name('account.cart.items.destroy');
    Route::delete('account/cart', [CartController::class, 'clear'])->middleware('idempotency')->name('account.cart.clear');

    Route::post('account/orders', [OrderController::class, 'store'])->middleware('idempotency:required')->name('account.orders.store');
    Route::get('account/orders', [OrderController::class, 'index'])->name('account.orders.index');
    Route::get('account/orders/{order}', [OrderController::class, 'show'])->name('account.orders.show');
    Route::post('account/orders/{order}/cancel', [OrderController::class, 'cancel'])->middleware('idempotency')->name('account.orders.cancel');
    Route::post('account/orders/{order}/complete', [OrderController::class, 'complete'])->middleware('idempotency')->name('account.orders.complete');
    Route::post('account/orders/{order}/dispute', [OrderController::class, 'dispute'])->middleware('idempotency')->name('account.orders.dispute');

    Route::get('account/store/orders', [MerchantOrderController::class, 'index'])->name('account.store.orders.index');
    Route::get('account/store/orders/{sub_order}', [MerchantOrderController::class, 'show'])->name('account.store.orders.show');
    Route::post('account/store/orders/{sub_order}/transition', [MerchantOrderController::class, 'transition'])
        ->middleware('idempotency')
        ->name('account.store.orders.transition');

    Route::get('roles', [RoleController::class, 'index'])
        ->middleware('permission:roles.view,sanctum')
        ->name('roles.index');
    Route::get('permissions', [PermissionController::class, 'index'])
        ->middleware('permission:permissions.view,sanctum')
        ->name('permissions.index');
});
