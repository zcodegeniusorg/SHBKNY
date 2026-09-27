<?php

namespace App\Domain\Identity\Http\Resources;

use App\Domain\Identity\Services\ContactHasher;
use App\Models\User;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin User */
class UserResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email ? ContactHasher::maskEmail($this->email) : null,
            'phone' => $this->phone ? ContactHasher::maskPhone($this->phone) : null,
            'email_verified_at' => $this->email_verified_at?->toIso8601String(),
            'phone_verified_at' => $this->phone_verified_at?->toIso8601String(),
            'role' => $this->primaryRole(),
            'is_active' => $this->is_active,
            'locale' => $this->locale,
            'currency' => $this->currency,
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}
