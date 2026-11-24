<?php

namespace App\Domain\Content\Http\Resources;

use App\Models\Setting;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin Setting */
class PublicSettingResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'key' => $this->key,
            'value' => $this->value,
            'group' => $this->group,
        ];
    }
}
