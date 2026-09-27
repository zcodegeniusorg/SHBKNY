<?php

namespace App\Domain\Stores\Actions;

use App\Models\Store;
use App\Models\StoreSlugHistory;

/**
 * حلّ رابط متجر مهما كان مباشرًا أو قديمًا (من store_slugs_history).
 *
 * الأولوية: مطابقة مباشرة على stores.slug ← أحدث سجل في store_slugs_history ← null.
 */
final class StoreSlugRedirectAction
{
    public function resolve(string $slug): ?Store
    {
        $store = Store::where('slug', $slug)->first();

        if ($store !== null) {
            return $store;
        }

        $history = StoreSlugHistory::where('slug', $slug)
            ->with('store')
            ->first();

        return $history?->store;
    }

    public function canonicalSlug(string $slug): ?string
    {
        return $this->resolve($slug)?->slug;
    }
}
