<?php

namespace App\Domain\Search\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class SearchStoreResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'slug' => $this->slug,
            'description' => $this->description,
        ];
    }
}
