<?php

namespace App\Domain\Catalog\Http\Resources;

use App\Domain\Catalog\Services\BrandStorage;
use App\Models\Brand;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin Brand */
class BrandResource extends JsonResource
{
    public function toArray($request): array
    {
        $storage = app(BrandStorage::class);

        return [
            'id' => $this->id,
            'store_id' => $this->store_id,
            'name' => $this->name,
            'slug' => $this->slug,
            'logo_path' => $this->logo_path,
            'logo_url' => $storage->url($this->logo_path),
            'category_id' => $this->category_id,
            'category' => $this->whenLoaded('category', fn () => [
                'id' => $this->category->id,
                'name' => $this->category->name,
                'slug' => $this->category->slug,
            ]),
            'is_active' => $this->is_active,
        ];
    }
}
