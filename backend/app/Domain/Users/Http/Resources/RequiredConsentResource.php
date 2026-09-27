<?php

namespace App\Domain\Users\Http\Resources;

use App\Models\LegalPage;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin LegalPage */
class RequiredConsentResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'key' => $this->key,
            'title' => $this->title,
            'version' => $this->version,
        ];
    }
}
