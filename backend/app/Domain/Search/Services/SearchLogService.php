<?php

namespace App\Domain\Search\Services;

use App\Models\SearchLog;
use App\Models\Setting;
use App\Models\User;
use Illuminate\Support\Collection;

/**
 * تسجيل استعلامات البحث (احصائي — قسم 8) مع حفظ مصمت بسيط:
 * unknown_users تُحفظ بدون user_id؛ والاحتفاظ بالمغادرة يُدار من أمر ديسمبر
 * (search:purge-logs) بالسجل: search_logs_retention_days.
 */
final class SearchLogService
{
    public function record(
        string $q,
        ?array $types,
        int $resultCount,
        int $tookMs,
        ?User $user = null,
        ?string $ip = null,
        ?string $device = null,
        ?string $searchType = null,
    ): SearchLog {
        return SearchLog::create([
            'q' => mb_substr($q, 0, 255),
            'search_type' => $searchType !== null ? mb_substr($searchType, 0, 20) : null,
            'user_id' => $user?->id,
            'types' => $types === null ? null : array_values($types),
            'result_count' => max(0, $resultCount),
            'took_ms' => max(0, $tookMs),
            'ip' => $ip,
            'device' => $device,
        ]);
    }

    /**
     * يربط مشاهدة منتج بسجل البحث الذي قاد إليها (تحويل بحث → منتج).
     *
     * يُستدعى عندما ينقر المستخدم منتجًا من نتائج البحث. السجل الأحدث لهذا
     * المستخدم/الاستعلام هو المرشح الأرجح فيُحدَّث منتجه إن لم يكن مربوطًا.
     */
    public function linkProduct(User $user, string $q, int $productId): void
    {
        $log = SearchLog::query()
            ->where('user_id', $user->id)
            ->where('q', mb_substr($q, 0, 255))
            ->whereNull('product_id')
            ->latest('id')
            ->first();

        if ($log !== null) {
            $log->update(['product_id' => $productId]);
        }
    }

    /**
     * @return Collection<int, SearchLog>
     */
    public function recentFor(?User $user, int $limit = 10): Collection
    {
        if ($user === null) {
            return collect();
        }

        return SearchLog::query()
            ->where('user_id', $user->id)
            ->latest('id')
            ->limit($limit)
            ->get();
    }

    /**
     * الكلمات الشائعة المركّبة من البحث الفعلي (آخر [days]).
     *
     * @return array<int, array{q: string, count: int}>
     */
    public function popular(int $limit = 10, ?int $days = null): array
    {
        $days ??= (int) Setting::get('search.popular_days', 30);
        $minCount = (int) Setting::get('search.popular_min_queries', 2);

        return SearchLog::query()
            ->selectRaw('q, count(*) as total')
            ->where('created_at', '>=', now()->subDays(max(1, $days))->startOfDay())
            ->where('q', '!=', '')
            ->groupBy('q')
            ->having('total', '>=', $minCount)
            ->orderByDesc('total')
            ->limit(max(1, $limit))
            ->get()
            ->map(fn (SearchLog $log): array => ['q' => $log->q, 'count' => (int) $log->total])
            ->all();
    }
}
