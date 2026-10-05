<?php

namespace Database\Factories;

use App\Models\DevPlanScope;
use App\Support\Developer\DevPlanStatus;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<DevPlanScope>
 */
class DevPlanScopeFactory extends Factory
{
    protected $model = DevPlanScope::class;

    public function definition(): array
    {
        return [
            'code' => fake()->unique()->bothify('#.#'),
            'title' => fake()->sentence(4),
            'description' => fake()->paragraph(),
            'sort_order' => 0,
            'status' => DevPlanStatus::Todo,
        ];
    }

    /* ————— Cases تُقابل الحالات ————— */

    public function inProgress(): static
    {
        return $this->state(fn (): array => ['status' => DevPlanStatus::InProgress]);
    }

    public function done(): static
    {
        return $this->state(fn (): array => ['status' => DevPlanStatus::Done]);
    }

    public function deferred(): static
    {
        return $this->state(fn (): array => ['status' => DevPlanStatus::Deferred]);
    }

    public function ordered(int $order): static
    {
        return $this->state(fn (): array => ['sort_order' => $order]);
    }

    public function code(string $code): static
    {
        return $this->state(fn (): array => ['code' => $code]);
    }
}
