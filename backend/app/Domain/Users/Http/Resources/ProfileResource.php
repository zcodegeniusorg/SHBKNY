<?php

namespace App\Domain\Users\Http\Resources;

use App\Domain\Identity\Services\ContactHasher;
use App\Domain\Users\Services\AvatarStorage;
use App\Models\User;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin User */
class ProfileResource extends JsonResource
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
            'roles' => $this->getRoleNames()->values(),
            'avatar_url' => app(AvatarStorage::class)->url($this->avatar_path),
            'country' => $this->country,
            'region' => $this->region,
            'locale' => $this->locale,
            'currency' => $this->currency,
            'notification_preferences' => $this->notification_preferences ?? new \stdClass,
            'is_active' => $this->is_active,
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}
