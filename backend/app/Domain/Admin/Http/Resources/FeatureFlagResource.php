<?php

namespace App\Domain\Admin\Http\Resources;

use App\Models\FeatureFlag;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin FeatureFlag */
class FeatureFlagResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'key' => $this->key,
            'name' => $this->name,
            'description' => $this->description,
            'is_enabled' => $this->is_enabled,
        ];
    }
}
