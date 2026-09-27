<?php

namespace App\Domain\Admin\Http\Resources;

use App\Models\LegalPage;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin LegalPage */
class LegalPageResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'key' => $this->key,
            'title' => $this->title,
            'content' => $this->content,
            'version' => $this->version,
            'is_active' => $this->is_active,
            'is_mandatory' => $this->is_mandatory,
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
