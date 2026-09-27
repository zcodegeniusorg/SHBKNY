<?php

namespace App\Domain\Identity\Http\Resources;

use App\Models\AuthSession;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin AuthSession */
class AuthSessionResource extends JsonResource
{
    public function toArray($request): array
    {
        $currentTokenId = $request->user()?->currentAccessToken()?->id;

        return [
            'id' => $this->id,
            'device' => $this->device,
            'ip' => $this->ip,
            'user_agent' => $this->user_agent,
            'last_active_at' => $this->last_active_at?->toIso8601String(),
            'is_current' => $this->token_id === $currentTokenId,
        ];
    }
}
