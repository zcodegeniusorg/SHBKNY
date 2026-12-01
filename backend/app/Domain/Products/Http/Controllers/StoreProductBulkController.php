<?php

namespace App\Domain\Products\Http\Controllers;

use App\Domain\Products\Actions\ChangeStockAction;
use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Store;
use App\Support\Api\ApiResponse;
use App\Support\Audit\AuditService;
use App\Support\Commerce\Money;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/** تعديل جماعي لسعر ومخزون منتجات المتجر (من CSV يُقرأ في المتصفح). كل صف مستقل ولا يفشل الباقي بسببه. */
class StoreProductBulkController extends Controller
{
    public function __construct(private readonly ChangeStockAction $changeStock) {}

    public function update(Request $request, Store $store): JsonResponse
    {
        $this->authorize('update', $store);

        $data = $request->validate([
            'rows' => ['required', 'array', 'min:1', 'max:500'],
            'rows.*.sku' => ['required', 'string', 'max:100'],
            'rows.*.price' => ['nullable', 'numeric', 'min:0', 'max:1000000'],
            'rows.*.stock' => ['nullable', 'integer', 'min:0', 'max:10000000'],
        ]);

        $results = [];
        $updated = 0;

        foreach ($data['rows'] as $row) {
            $product = Product::query()->where('store_id', $store->id)->where('sku', $row['sku'])->first();
            if (! $product) {
                $results[] = ['sku' => $row['sku'], 'status' => 'not_found'];

                continue;
            }
            $notes = [];
            if (($row['price'] ?? null) !== null && (string) $row['price'] !== '') {
                $product->update(['price_minor' => Money::toMinor((string) $row['price'])]);
                $notes[] = 'price';
            }
            if (($row['stock'] ?? null) !== null && (string) $row['stock'] !== '') {
                if ($product->variants()->exists()) {
                    $notes[] = 'stock_skipped_has_variants';
                } else {
                    $this->changeStock->run($product, (int) $row['stock'], 'store');
                    $notes[] = 'stock';
                }
            }
            $updated++;
            $results[] = ['sku' => $row['sku'], 'status' => 'updated', 'changed' => $notes];
        }

        AuditService::log('products.bulk_update', $store, [], ['rows' => count($data['rows']), 'updated' => $updated], 'products');

        return ApiResponse::success(['updated' => $updated, 'results' => $results]);
    }
}
