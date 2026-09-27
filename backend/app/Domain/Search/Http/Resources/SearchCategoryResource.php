<?php

namespace App\Domain\Search\Http\Resources;

use App\Domain\Catalog\Services\CategoryStorage;
use Illuminate\Http\Resources\Json\JsonResource;

class SearchCategoryResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'slug' => $this->slug,
            'image_url' => app(CategoryStorage::class)->url($this->image_path),
            'parent_name' => $this->parent?->name,
        ];
    }
}
