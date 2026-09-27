<?php

namespace Database\Factories;

use App\Models\PromoStrip;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<PromoStrip>
 */
class PromoStripFactory extends Factory
{
    protected $model = PromoStrip::class;

    public function definition(): array
    {
        return [
            'store_id' => null,
            'text_ar' => fake()->sentence(),
            'text_en' => null,
            'icon' => null,
            'link' => null,
            'is_active' => true,
            'sort_order' => 0,
            'starts_at' => null,
            'ends_at' => null,
        ];
    }

    public function forStore(mixed $store): static
    {
        return $this->state(fn (): array => ['store_id' => $store->id]);
    }

    public function inactive(): static
    {
        return $this->state(fn (): array => ['is_active' => false]);
    }

    public function expired(): static
    {
        return $this->state(fn (): array => [
            'starts_at' => now()->subDays(2),
            'ends_at' => now()->subDay(),
        ]);
    }

    public function scheduled(): static
    {
        return $this->state(fn (): array => [
            'starts_at' => now()->addDay(),
            'ends_at' => now()->addDays(2),
        ]);
    }
}
