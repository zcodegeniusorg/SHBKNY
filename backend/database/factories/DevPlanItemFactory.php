<?php

namespace Database\Factories;

use App\Models\DevPlanItem;
use App\Models\DevPlanScope;
use App\Support\Developer\DevPlanStatus;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<DevPlanItem>
 */
class DevPlanItemFactory extends Factory
{
    protected $model = DevPlanItem::class;

    public function definition(): array
    {
        return [
            'dev_plan_scope_id' => DevPlanScope::factory(),
            'code' => null,
            'title' => fake()->sentence(4),
            'description' => fake()->paragraph(),
            'is_done' => false,
            'status' => DevPlanStatus::Todo,
            'sort_order' => 0,
            'notes' => null,
        ];
    }

    /* ————— Cases تُقابل الحالات ————— */

    public function inProgress(): static
    {
        return $this->state(fn (): array => ['status' => DevPlanStatus::InProgress]);
    }

    /** منجز في الخطة ومطابق للـcheckbox في `PLAN.md`. */
    public function done(): static
    {
        return $this->state(fn (): array => ['status' => DevPlanStatus::Done, 'is_done' => true]);
    }

    public function deferred(): static
    {
        return $this->state(fn (): array => ['status' => DevPlanStatus::Deferred]);
    }

    public function checked(): static
    {
        return $this->state(fn (): array => ['is_done' => true]);
    }

    public function ordered(int $order): static
    {
        return $this->state(fn (): array => ['sort_order' => $order]);
    }

    public function noted(string $notes): static
    {
        return $this->state(fn (): array => ['notes' => $notes]);
    }
}
