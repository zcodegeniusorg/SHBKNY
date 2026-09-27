<?php

namespace App\Domain\Catalog\Http\Resources;

use App\Domain\Catalog\Services\CategoryStorage;
use App\Models\Category;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin Category */
class CategoryResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'slug' => $this->slug,
            'icon' => $this->icon,
            'image_path' => $this->image_path,
            'image_url' => app(CategoryStorage::class)->url($this->image_path),
            'description' => $this->description,
            'sort_order' => $this->sort_order,
            'is_active' => $this->is_active,
            'parent_id' => $this->parent_id,
            'parent_name' => $this->whenLoaded('parent', fn () => $this->parent->name),
            'children_count' => $this->whenCounted('children'),
            'children' => CategoryResource::collection($this->whenLoaded('children')),
        ];
    }
}
