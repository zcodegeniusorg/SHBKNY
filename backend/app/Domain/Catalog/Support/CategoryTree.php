<?php

namespace App\Domain\Catalog\Support;

use App\Models\Category;
use Illuminate\Support\Collection;

/**
 * بناء شجرة التصنيفات من سطر واحدة لكل عقدة (بلا استعلامات متكررة).
 */
final class CategoryTree
{
    /**
     * @return array<int, Category> العقد الجذرية مع children محمّلة كمجموعة أعشاش
     */
    public static function active(int $maxDepth = 3): Collection
    {
        $all = Category::query()
            ->active()
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get();

        return self::nest($all, null, $maxDepth);
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    public static function activeForAdmin(int $maxDepth = 3): array
    {
        $all = Category::query()
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get();

        $payload = static function (Category $category) use ($all, &$payload): array {
            $children = $all->where('parent_id', $category->id)
                ->sortBy(['sort_order', 'name'])
                ->values();

            return [
                'category' => $category,
                'children' => $children->map(fn (Category $child): array => $payload($child))->all(),
            ];
        };

        return $all->whereNull('parent_id')->map(fn (Category $category): array => $payload($category))->all();
    }

    /**
     * @param  Collection<int, Category>  $all
     * @return Collection<int, Category>
     */
    private static function nest(Collection $all, ?int $parentId, int $depthLeft): Collection
    {
        $children = $all->where('parent_id', $parentId)->values();

        if ($depthLeft <= 1) {
            return $children;
        }

        return $children->map(function (Category $category) use ($all, $depthLeft): Category {
            $category->setRelation('children', self::nest($all, $category->id, $depthLeft - 1));

            return $category;
        });
    }
}
