<?php

namespace App\Domain\Search\Http\Resources;

use App\Domain\Products\Services\ProductImageStorage;
use Illuminate\Http\Resources\Json\JsonResource;

class SearchProductResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->id,
            'public_id' => $this->public_id,
            'name' => $this->name,
            'slug' => $this->slug,
            'price' => (float) $this->price,
            'main_image' => app(ProductImageStorage::class)->url($this->mainImagePath()),
            'store_name' => $this->store?->name,
            'brand_name' => $this->brand?->name,
        ];
    }
}
