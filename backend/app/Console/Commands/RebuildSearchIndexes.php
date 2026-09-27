<?php

namespace App\Console\Commands;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use App\Models\Store;
use Illuminate\Console\Command;
use Meilisearch\Client;
use Meilisearch\Exceptions\ApiException;

/**
 * إعادة بناء فهارس البحث لكل النماذج القابلة للبحث [2.6].
 *
 * السلوك:
 * - driver=meilisearch مع --swap: تبني فهرس مؤقت لكل نموذج وتطبّق إعداداته
 *   ثم تبدّل Atomically (بلا نافذة فراغ)، ثم تتخلص من الفهرس القديم.
 * - خلاف ذلك (collection/dev/test والـ CI): `makeAllSearchable` العادي وهو كافٍ
 *   لأن CollectionEngine يقرأ من قاعدة البيانات مباشرة.
 */
final class RebuildSearchIndexes extends Command
{
    protected $signature = 'search:rebuild {--swap : نمط Index Swap الذري لـ Meilisearch}';

    protected $description = 'إعادة بناء فهارس البحث (Product/Store/Category/Brand).';

    /** @var list<class-string<Model&Searchable>> */
    public const SEARCHABLES = [
        Product::class,
        Store::class,
        Category::class,
        Brand::class,
    ];

    public function handle(): int
    {
        if (config('scout.driver') === 'meilisearch' && (bool) $this->option('swap')) {
            $this->rebuildWithSwap();

            return self::SUCCESS;
        }

        foreach (self::SEARCHABLES as $model) {
            $count = $model::count();
            $model::makeAllSearchable();
            $this->line(sprintf('Indexed <info>%s</info> (%d records).', $model, $count));
        }

        $this->info('Search indexes rebuilt.');

        return self::SUCCESS;
    }

    private function rebuildWithSwap(): void
    {
        $base = config('scout');
        $prefix = (string) ($base['prefix'] ?? '');
        $client = new Client(
            (string) config('scout.meilisearch.host'),
            (string) (config('scout.meilisearch.key') ?? ''),
        );

        foreach (self::SEARCHABLES as $model) {
            $instance = new $model;
            $baseIndex = (string) $instance->searchableAs();
            $settings = config("scout.meilisearch.index-settings.{$baseIndex}", []);

            $this->ensureSwapTarget($client, $prefix.$baseIndex, $settings);

            $tempIndex = $baseIndex.'_tmp_build';
            $this->applySettings($client, $prefix.$tempIndex, $settings);

            $documents = $model::query()->get()->map(
                fn ($row): array => array_merge(['id' => (string) $row->getScoutKey()], $row->toSearchableArray()),
            )->all();

            $client->index($prefix.$tempIndex)->addDocuments($documents);
            $this->line(sprintf('Built temp index <info>%s</info> (%d records).', $prefix.$tempIndex, count($documents)));
        }

        $names = collect(self::SEARCHABLES)
            ->map(fn (string $model): string => (string) (new $model)->searchableAs())
            ->all();

        $client->swapIndexes(collect($names)->map(
            fn (string $name): array => [$prefix.$name, $prefix.$name.'_tmp_build'],
        )->all());

        foreach ($names as $name) {
            $client->index($prefix.$name.'_tmp_build')->delete();
        }

        $this->info('Meilisearch indexes swapped atomically.');
    }

    /**
     * Meilisearch requires both indexes of a swap pair to exist. On a fresh
     * install the production index is missing, so create an empty placeholder
     * carrying the configured settings before the temp index is swapped in.
     *
     * @param  array<string, mixed>  $settings
     */
    private function ensureSwapTarget(Client $client, string $name, array $settings): void
    {
        try {
            $client->index($name)->fetchRawInfo();

            return;
        } catch (ApiException $e) {
            if ($e->getCode() !== 404) {
                throw $e;
            }
        }

        $this->applySettings($client, $name, $settings);
    }

    /**
     * @param  array<string, mixed>  $settings
     */
    private function applySettings(Client $client, string $name, array $settings): void
    {
        if ($settings === []) {
            return;
        }

        if (isset($settings['searchableAttributes'])) {
            $client->index($name)->updateSearchableAttributes($settings['searchableAttributes']);
        }
        if (isset($settings['filterableAttributes'])) {
            $client->index($name)->updateFilterableAttributes($settings['filterableAttributes']);
        }
        if (isset($settings['sortableAttributes'])) {
            $client->index($name)->updateSortableAttributes($settings['sortableAttributes']);
        }
    }
}
