<?php

namespace App\Domain\Content\Http\Resources;

use App\Models\LegalPage;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin LegalPage */
class PublicLegalPageResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'key' => $this->key,
            'title' => $this->title,
            'content' => $this->content,
            'version' => $this->version,
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
