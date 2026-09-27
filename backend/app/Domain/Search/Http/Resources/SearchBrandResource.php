<?php

namespace App\Domain\Search\Http\Resources;

use App\Domain\Catalog\Services\BrandStorage;
use Illuminate\Http\Resources\Json\JsonResource;

class SearchBrandResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'slug' => $this->slug,
            'logo_url' => app(BrandStorage::class)->url($this->logo_path),
        ];
    }
}
