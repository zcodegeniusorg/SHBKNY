<?php

namespace App\Support\Commerce;

use App\Models\Store;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Scope;

/**
 * Modal Scope إجباري لعزل بيانات المتجر [2.1].
 *
 * - يعمل فقط عند وجود سياق متجر (StoreContext::has()) — المسارات العامة/الأدمن بلا سياق.
 * - يُسجَّل فقط على النماذج التي تملك عمود store_id (تقنيًا: Store تُقيد بـ id،
 *   Product بـ store_id). Order يُضاف عند إدخال store_id في sub_orders (نطاق 3.2).
 */
final class StoreScope implements Scope
{
    public function apply(Builder $builder, Model $model): void
    {
        if (! StoreContext::has()) {
            return;
        }

        $storeId = StoreContext::id();

        if ($model instanceof Store) {
            $builder->where($model->getTable().'.id', $storeId);

            return;
        }

        $builder->where($model->getTable().'.store_id', $storeId);
    }
}
