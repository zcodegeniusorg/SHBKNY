<?php

namespace App\Domain\Packages\Http\Resources;

use App\Support\Commerce\Money;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PackageResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'slug' => $this->slug,
            'description' => $this->description,
            'price_minor' => (int) $this->price_minor,
            'price' => Money::toMajor((int) $this->price_minor),
            'currency' => Money::code(),
            'duration_days' => (int) $this->duration_days,
            'is_active' => (bool) $this->is_active,
            'sort_order' => (int) $this->sort_order,
            'features' => $this->whenLoaded('features', fn () => $this->features->map(fn ($feature) => [
                'key' => $feature->feature_key,
                'label' => $feature->label,
                'enabled' => (bool) $feature->enabled,
                'limit' => $feature->limit_value === null ? null : (int) $feature->limit_value,
            ])->values()->all()),
        ];
    }
}
