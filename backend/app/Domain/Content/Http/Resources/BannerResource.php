<?php

namespace App\Domain\Content\Http\Resources;

use App\Domain\Content\Services\BannerStorage;
use App\Models\Banner;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin Banner */
class BannerResource extends JsonResource
{
    public function toArray($request): array
    {
        $storage = app(BannerStorage::class);

        return [
            'id' => $this->id,
            'store_id' => $this->store_id,
            'name_ar' => $this->name_ar,
            'name_en' => $this->name_en,
            'image_desktop' => $storage->url($this->image_desktop_path),
            'image_mobile' => $storage->url($this->image_mobile_path),
            'link' => $this->link,
            'is_active' => $this->is_active,
            'sort_order' => $this->sort_order,
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
