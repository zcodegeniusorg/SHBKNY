<?php

namespace App\Models;

use App\Support\Developer\DevPlanIssueSource;
use App\Support\Developer\DevPlanIssueStatus;
use App\Support\Developer\DevPlanIssueType;
use App\Support\Developer\DevPlanStatus;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * issue في خطة التطوير — لقطة محلية لقائمة العمل (نطاق جديد خارج المواصفات).
 *
 * `source` يحدد هل السجل مستورد من GitHub أم أُنشئ داخل المنصة، و`status`
 * يحفظ حالة GitHub التاريخية بينما `local_status` هي الحالة المعتمدة للعرض.
 *
 * @property DevPlanIssueSource $source
 * @property DevPlanIssueStatus $status
 * @property DevPlanIssueType|null $issue_type
 * @property DevPlanStatus $local_status
 */
class DevPlanIssue extends Model
{
    use HasFactory;

    protected $guarded = ['id'];

    protected function casts(): array
    {
        return [
            'source' => DevPlanIssueSource::class,
            'status' => DevPlanIssueStatus::class,
            'issue_type' => DevPlanIssueType::class,
            'local_status' => DevPlanStatus::class,
            'labels' => 'array',
            'sort_order' => 'integer',
            'source_number' => 'integer',
        ];
    }

    /** النطاق المرتبط — `null` يعني issue مستقل (تشغيل/بنية/أمان). */
    public function scope(): BelongsTo
    {
        return $this->belongsTo(DevPlanScope::class, 'dev_plan_scope_id');
    }

    /** البند المرتبط مباشرة — اختياري فوق ارتباط النطاق. */
    public function item(): BelongsTo
    {
        return $this->belongsTo(DevPlanItem::class, 'dev_plan_item_id');
    }

    public function scopeOrdered(Builder $query): Builder
    {
        return $query->orderBy('sort_order')->orderBy('id');
    }

    /** اللقطة المستوردة من GitHub. */
    public function scopeFromGithub(Builder $query): Builder
    {
        return $query->where('source', DevPlanIssueSource::Github->value);
    }

    /** الـissues التي أنشأها المطور داخل المنصة. */
    public function scopeLocal(Builder $query): Builder
    {
        return $query->where('source', DevPlanIssueSource::Local->value);
    }

    /** issues مستقلة غير مرتبطة بأي نطاق. */
    public function scopeStandalone(Builder $query): Builder
    {
        return $query->whereNull('dev_plan_scope_id');
    }
}
