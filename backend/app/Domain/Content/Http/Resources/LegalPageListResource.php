<?php

namespace App\Domain\Content\Http\Resources;

use App\Models\LegalPage;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin LegalPage */
class LegalPageListResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'key' => $this->key,
            'title' => $this->title,
            'version' => $this->version,
            'is_mandatory' => $this->is_mandatory,
        ];
    }
}
