<?php

namespace App\Domain\Packages\Http\Resources;

use App\Support\Commerce\Money;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class SubscriptionResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'status' => $this->status,
            'is_active' => (bool) $this->isActive(),
            'starts_at' => $this->starts_at?->toIso8601String(),
            'ends_at' => $this->ends_at?->toIso8601String(),
            'cancelled_at' => $this->cancelled_at?->toIso8601String(),
            'package' => $this->whenLoaded('package', fn () => new PackageResource($this->package->loadMissing('features'))),
            'store' => $this->whenLoaded('store', fn () => [
                'id' => $this->store->id,
                'name' => $this->store->name,
                'slug' => $this->store->slug,
            ]),
            'invoices' => $this->whenLoaded('invoices', fn () => SubscriptionInvoiceResource::collection($this->invoices)),
            'currency' => Money::code(),
        ];
    }
}
