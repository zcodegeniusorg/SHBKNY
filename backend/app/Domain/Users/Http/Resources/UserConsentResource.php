<?php

namespace App\Domain\Users\Http\Resources;

use App\Domain\Users\Models\UserConsent;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin UserConsent */
class UserConsentResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->id,
            'policy_key' => $this->policy_key,
            'policy_version' => $this->policy_version,
            'consent_type' => $this->consent_type,
            'consented_at' => $this->consented_at?->toIso8601String(),
        ];
    }
}
