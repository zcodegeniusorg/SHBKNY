<?php

namespace App\Models;

use App\Support\Developer\DevPlanStatus;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * نطاق في خطة التطوير — نسخة `PLAN.md` القابلة للتتبع (نطاق جديد خارج المواصفات).
 *
 * @property DevPlanStatus $status
 */
class DevPlanScope extends Model
{
    use HasFactory;

    protected $guarded = ['id'];

    protected function casts(): array
    {
        return [
            'status' => DevPlanStatus::class,
            'sort_order' => 'integer',
        ];
    }

    /** بنود النطاق — الترتيب يقرأ عبر scopeOrdered لا في العلاقة نفسها. */
    public function items(): HasMany
    {
        return $this->hasMany(DevPlanItem::class, 'dev_plan_scope_id');
    }

    /** الـissues المرتبطة بهذا النطاق؛ الـissues المستقلة بـ`dev_plan_scope_id = null`. */
    public function issues(): HasMany
    {
        return $this->hasMany(DevPlanIssue::class, 'dev_plan_scope_id');
    }

    /** ترتيب العرض كما في `PLAN.md`. */
    public function scopeOrdered(Builder $query): Builder
    {
        return $query->orderBy('sort_order')->orderBy('id');
    }

    /** النطاق المنجز بالكامل. */
    public function scopeDone(Builder $query): Builder
    {
        return $query->where('status', DevPlanStatus::Done->value);
    }
}
