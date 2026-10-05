<?php

namespace Database\Factories;

use App\Models\DevPlanIssue;
use App\Models\DevPlanScope;
use App\Support\Developer\DevPlanIssueSource;
use App\Support\Developer\DevPlanIssueStatus;
use App\Support\Developer\DevPlanIssueType;
use App\Support\Developer\DevPlanStatus;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<DevPlanIssue>
 */
class DevPlanIssueFactory extends Factory
{
    protected $model = DevPlanIssue::class;

    public function definition(): array
    {
        return [
            'dev_plan_scope_id' => null,
            'dev_plan_item_id' => null,

            /* issue محلي افتراضيًا: `source_number` يبقى null ولا يمس unique index. */
            'source' => DevPlanIssueSource::Local,
            'source_number' => null,
            'source_url' => null,

            'title' => fake()->sentence(5),
            'body' => fake()->paragraphs(2, true),
            'status' => DevPlanIssueStatus::Open,
            'local_status' => DevPlanStatus::Todo,
            'issue_type' => null,
            'milestone' => null,
            'labels' => [],
            'sort_order' => 0,
        ];
    }

    /* ————— Cases تُقابل الحالات ————— */

    public function fromGithub(int $number): static
    {
        return $this->state(fn (): array => [
            'source' => DevPlanIssueSource::Github,
            'source_number' => $number,
            'source_url' => sprintf('https://github.com/zcodegeniusorg/SHBKNY/issues/%d', $number),
        ]);
    }

    /** issue نطاق منقول من `PLAN.md`. */
    public function scopeIssue(): static
    {
        return $this->state(fn (): array => [
            'issue_type' => DevPlanIssueType::Scope,
            'labels' => ['type:scope'],
        ]);
    }

    public function bug(): static
    {
        return $this->state(fn (): array => [
            'issue_type' => DevPlanIssueType::Bug,
            'labels' => ['bug'],
        ]);
    }

    public function closed(): static
    {
        return $this->state(fn (): array => ['status' => DevPlanIssueStatus::Closed]);
    }

    public function inProgress(): static
    {
        return $this->state(fn (): array => ['local_status' => DevPlanStatus::InProgress]);
    }

    public function done(): static
    {
        return $this->state(fn (): array => ['local_status' => DevPlanStatus::Done]);
    }

    public function deferred(): static
    {
        return $this->state(fn (): array => ['local_status' => DevPlanStatus::Deferred]);
    }

    /** مرتبط بنطاق — يظهر داخل النطاق بدل مجموعة الـissues المستقلة. */
    public function forScope(DevPlanScope|int $scope): static
    {
        return $this->state(fn (): array => [
            'dev_plan_scope_id' => $scope instanceof DevPlanScope ? $scope->getKey() : $scope,
        ]);
    }

    public function standalone(): static
    {
        return $this->state(fn (): array => ['dev_plan_scope_id' => null]);
    }

    public function ordered(int $order): static
    {
        return $this->state(fn (): array => ['sort_order' => $order]);
    }
}
