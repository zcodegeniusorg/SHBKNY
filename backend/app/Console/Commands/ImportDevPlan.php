<?php

namespace App\Console\Commands;

use App\Models\DevPlanIssue;
use App\Models\DevPlanItem;
use App\Models\DevPlanScope;
use App\Support\Developer\DevPlanIssueSource;
use App\Support\Developer\DevPlanIssueStatus;
use App\Support\Developer\DevPlanIssueType;
use App\Support\Developer\DevPlanStatus;
use Illuminate\Console\Command;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use RuntimeException;

/**
 * استيراد خطة التطوير إلى قاعدة البيانات من `PLAN.md` + لقطة issues محلية.
 *
 * `PLAN.md` و`TASKS.md` مجمّدان، فهذه العملية تنسخ المواصفات إلى جداول المتابعة
 * وتحوّلها إلى حالة قابلة للتعديل. **لا تتصل بـGitHub إطلاقًا**:Issues تأتي من
 * ملف لقطة مُودَع في المستودع، والـissues الجديدة تُضاف في الصفحة كـ`local`.
 *
 * idempotent: تشغيله مرة أخرى يحدّث نفس السجلات ولا يُنشئ تكرارًا.
 */
final class ImportDevPlan extends Command
{
    protected $signature = 'dev-plans:import
                            {--plan= : مسار ملف PLAN.md (افتراضيًا جذر المستودع)}
                            {--issues= : مسار لقطة issues (افتراضيًا database/seeders/data/dev-plan-issues.json)}
                            {--fresh : مسح جداول الخطة الثلاثة قبل الاستيراد}';

    protected $description = 'استيراد نطاقات وبنود PLAN.md ولقطة الـissues إلى جداول خطة التطوير.';

    /**
     * عنوان issue النطاق يبدأ برقم النطاق نفسه: `3.3 — الدفع وتعدد البوابات`.
     */
    private const string ISSUE_SCOPE_PATTERN = '/^(\d+\.\d+(?:\.\d+)?)\s*[—–-]\s*/u';

    /** نطاقات `## النطاق 3.3 — …` ونطاق فرعي `### 1.9.1 — …`. */
    private const string SCOPE_H2_PATTERN = '/^##\s+النطاق\s+(\d+\.\d+(?:\.\d+)?)\s*[—–-]\s*(.+)$/u';

    private const string SCOPE_H3_PATTERN = '/^###\s+(\d+\.\d+\.\d+)\s*[—–-]\s*(.+)$/u';

    /** checkbox على مستوى القائمة الجذرية فقط — كل الـ388 بندًا في `PLAN.md` بلا تداخل. */
    private const string ITEM_PATTERN = '/^-\s+\[([ xX])\]\s+(.+)$/u';

    /** علامة `PLAN.md` على البنود المؤجَّلة. */
    private const string DEFERRED_MARKER = 'مؤجل';

    private const string PARTIAL_MARKER = 'جزئي';

    public function handle(): int
    {
        $planPath = $this->option('plan') ?: dirname(base_path()).DIRECTORY_SEPARATOR.'PLAN.md';
        $issuesPath = $this->option('issues') ?: database_path('seeders'.DIRECTORY_SEPARATOR.'data'.DIRECTORY_SEPARATOR.'dev-plan-issues.json');

        if (! File::exists($planPath)) {
            $this->error(sprintf('PLAN.md غير موجود: %s', $planPath));

            return self::FAILURE;
        }

        if (! File::exists($issuesPath)) {
            $this->error(sprintf('لقطة الـissues غير موجودة: %s', $issuesPath));

            return self::FAILURE;
        }

        if ($this->option('fresh')) {
            $this->purge();
            $this->line('تم مسح جداول الخطة الثلاثة (--fresh).');
        }

        $scopeCount = $this->importScopes($this->parsePlan($planPath));
        [$issueCount, $linkedCount] = $this->importIssues($issuesPath);

        $this->newLine();
        $this->info(sprintf('نطاقات: %d | بنود: %d | issues: %d (مرتبطة بنطاق: %d | مستقلة: %d)', $scopeCount, DevPlanItem::query()->count(), $issueCount, $linkedCount, $issueCount - $linkedCount));
        $this->line('لا يوجد أي اتصال بـGitHub: اللقطة ثابتة والـissues الجديدة تُضاف كـlocal.');

        return self::SUCCESS;
    }

    /* ————— PLAN.md ————— */

    /**
     * @return list<array{code: string, title: string, sort_order: int, items: list<array{code: string, title: string, is_done: bool, status: DevPlanStatus}>}>
     */
    private function parsePlan(string $path): array
    {
        $scopes = [];
        $currentIndex = null;

        foreach (File::lines($path) as $line) {
            $line = rtrim($line);

            $heading = $this->matchScopeHeading($line);
            if ($heading !== null) {
                $scopes[] = [
                    'code' => $heading['code'],
                    'title' => trim($heading['title']),
                    'sort_order' => count($scopes),
                    'items' => [],
                ];
                $currentIndex = array_key_last($scopes);

                continue;
            }

            if ($currentIndex === null) {
                continue;
            }

            if (preg_match(self::ITEM_PATTERN, $line, $matches) !== 1) {
                continue;
            }

            $code = sprintf('%s.%d', $scopes[$currentIndex]['code'], count($scopes[$currentIndex]['items']) + 1);

            $scopes[$currentIndex]['items'][] = [
                'code' => $code,
                'title' => trim($matches[2]),
                'is_done' => in_array($matches[1], ['x', 'X'], true),
                'status' => $this->itemStatus($matches[1], $matches[2]),
            ];
        }

        return $scopes;
    }

    /** @return array{code: string, title: string}|null */
    private function matchScopeHeading(string $line): ?array
    {
        foreach ([self::SCOPE_H2_PATTERN, self::SCOPE_H3_PATTERN] as $pattern) {
            if (preg_match($pattern, $line, $matches) === 1) {
                return ['code' => $matches[1], 'title' => $matches[2]];
            }
        }

        return null;
    }

    /** checkbox `[x]` منجز · `مؤجل` مؤجّل · `جزئي` جارٍ · غير ذلك لم يبدأ. */
    private function itemStatus(string $box, string $title): DevPlanStatus
    {
        if (in_array($box, ['x', 'X'], true)) {
            return DevPlanStatus::Done;
        }

        if (str_contains($title, self::DEFERRED_MARKER)) {
            return DevPlanStatus::Deferred;
        }

        if (str_contains($title, self::PARTIAL_MARKER)) {
            return DevPlanStatus::InProgress;
        }

        return DevPlanStatus::Todo;
    }

    /** @param  list<array{code: string, title: string, sort_order: int, items: list<array{code: string, title: string, is_done: bool, status: DevPlanStatus>}>}  $parsed */
    private function importScopes(array $parsed): int
    {
        $count = 0;

        foreach ($parsed as $scopeData) {
            $scope = DevPlanScope::query()->updateOrCreate(
                ['code' => $scopeData['code']],
                [
                    'title' => $scopeData['title'],
                    'sort_order' => $scopeData['sort_order'],
                ],
            );

            foreach ($scopeData['items'] as $index => $itemData) {
                DevPlanItem::query()->updateOrCreate(
                    [
                        'dev_plan_scope_id' => $scope->getKey(),
                        'code' => $itemData['code'],
                    ],
                    [
                        'title' => $itemData['title'],
                        'is_done' => $itemData['is_done'],
                        'status' => $itemData['status'],
                        'sort_order' => $index,
                    ],
                );
            }

            $this->syncScopeStatus($scope);

            $count++;
        }

        return $count;
    }

    /**
     * حالة النطاق مشتقّة من بنوده: منجز كله · جارٍ إن كان فيه منجز أو جارٍ ·
     * مؤجّل إن كان كله مؤجّل · غير ذلك لم يبدأ. المطور يقدر يغيّرها يدويًا بعدها.
     */
    private function syncScopeStatus(DevPlanScope $scope): void
    {
        /* cast الـenum يُرجع كائنات، والمقارنة هنا على القيم النصية. */
        $statuses = $scope->items()->pluck('status')->map(fn (DevPlanStatus $status): string => $status->value)->all();

        if ($statuses === []) {
            return;
        }

        $status = match (true) {
            count(array_unique($statuses)) === 1 && $statuses[0] === DevPlanStatus::Done->value => DevPlanStatus::Done,
            in_array(DevPlanStatus::InProgress->value, $statuses, true) => DevPlanStatus::InProgress,
            in_array(DevPlanStatus::Done->value, $statuses, true) => DevPlanStatus::InProgress,
            count(array_unique($statuses)) === 1 && $statuses[0] === DevPlanStatus::Deferred->value => DevPlanStatus::Deferred,
            default => DevPlanStatus::Todo,
        };

        if ($scope->status !== $status) {
            $scope->forceFill(['status' => $status])->save();
        }
    }

    /* ————— Issues ————— */

    /** @return array{int, int} إجمالي، مرتبطة بنطاق */
    private function importIssues(string $path): array
    {
        $payload = json_decode(File::get($path), true, 512, JSON_THROW_ON_ERROR);

        if (! is_array($payload['issues'] ?? null)) {
            throw new RuntimeException('ملف لقطة الـissues لا يحتوي على مصفوفة issues.');
        }

        $scopesByCode = DevPlanScope::query()->pluck('id', 'code');
        $count = 0;
        $linked = 0;

        foreach ($payload['issues'] as $issue) {
            $labels = array_values((array) ($issue['labels'] ?? []));
            $scopeId = $this->matchIssueScope((string) $issue['title'], $scopesByCode);

            if ($scopeId !== null) {
                $linked++;
            }

            DevPlanIssue::query()->updateOrCreate(
                [
                    'source' => DevPlanIssueSource::Github->value,
                    'source_number' => (int) $issue['number'],
                ],
                [
                    'dev_plan_scope_id' => $scopeId,
                    'source_url' => $issue['url'] ?? null,
                    'title' => $issue['title'],
                    'body' => $issue['body'] ?? null,
                    'status' => $issue['state'] === 'closed'
                        ? DevPlanIssueStatus::Closed->value
                        : DevPlanIssueStatus::Open->value,
                    'local_status' => $this->issueLocalStatus($issue['state'], $labels),
                    'issue_type' => $this->issueType($labels),
                    'milestone' => $issue['milestone'] ?? null,
                    'labels' => $labels,
                ],
            );

            $count++;
        }

        return [$count, $linked];
    }

    /**
     * issue النطاق يبدأ عنوانه برقم النطاق؛ لا يُربط إلا إن كان النطاق موجودًا فعلًا
     * حتى لا يُنشأ ارتباط إلى نطاق غير مُستورد.
     *
     * @param  Collection<string, int>  $scopesByCode
     */
    private function matchIssueScope(string $title, $scopesByCode): ?int
    {
        if (preg_match(self::ISSUE_SCOPE_PATTERN, $title, $matches) !== 1) {
            return null;
        }

        return $scopesByCode->get($matches[1]);
    }

    /**
     * GitHub مغلق ⇐ منجز · label `state:deferred` ⇐ مؤجّل · غير ذلك لم يبدأ.
     *
     * @param  list<string>  $labels
     */
    private function issueLocalStatus(string $state, array $labels): DevPlanStatus
    {
        if ($state === 'closed') {
            return DevPlanStatus::Done;
        }

        if (in_array('state:deferred', $labels, true)) {
            return DevPlanStatus::Deferred;
        }

        return DevPlanStatus::Todo;
    }

    /**
     * التصنيف مشتق من labels؛ issue محلي بلا تصنيف يبقى null.
     * `area:*` و`sev:*` و`state:*` بيانات وصفية تحفظ في `labels` لا هنا.
     *
     * @param  list<string>  $labels
     */
    private function issueType(array $labels): ?string
    {
        $map = [
            'type:scope' => DevPlanIssueType::Scope->value,
            'bug' => DevPlanIssueType::Bug->value,
            'enhancement' => DevPlanIssueType::Enhancement->value,
            'documentation' => DevPlanIssueType::Documentation->value,
        ];

        foreach ($map as $label => $type) {
            if (in_array($label, $labels, true)) {
                return $type;
            }
        }

        return null;
    }

    private function purge(): void
    {
        DB::transaction(function (): void {
            DevPlanIssue::query()->delete();
            DevPlanItem::query()->delete();
            DevPlanScope::query()->delete();
        });
    }
}
