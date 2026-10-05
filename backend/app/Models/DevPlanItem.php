<?php

namespace App\Models;

use App\Support\Developer\DevPlanStatus;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * بند داخل نطاق خطة التطوير (نطاق جديد خارج المواصفات).
 *
 * `is_done` تحفظ حالة الـcheckbox كما وردت في `PLAN.md`، و`status` هي الحالة
 * التشغيلية المعتمدة في صفحة المطور؛ الاثنتان قد تختلفان عمدًا.
 *
 * @property DevPlanStatus $status
 */
class DevPlanItem extends Model
{
    use HasFactory;

    protected $guarded = ['id'];

    protected function casts(): array
    {
        return [
            'status' => DevPlanStatus::class,
            'is_done' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    public function scope(): BelongsTo
    {
        return $this->belongsTo(DevPlanScope::class, 'dev_plan_scope_id');
    }

    /** الـissues المرتبطة بهذا البند مباشرة. */
    public function issues(): HasMany
    {
        return $this->hasMany(DevPlanIssue::class, 'dev_plan_item_id');
    }

    /** ترتيب العرض كما في `PLAN.md`. */
    public function scopeOrdered(Builder $query): Builder
    {
        return $query->orderBy('sort_order')->orderBy('id');
    }

    public function scopeDone(Builder $query): Builder
    {
        return $query->where('status', DevPlanStatus::Done->value);
    }
}
