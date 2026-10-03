<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$service = app(App\Domain\Content\Services\HomeService::class);
$sections = $service->getSections();

foreach ($sections as $section) {
    if (!in_array($section['type'], ['offers','new_products','recommended','popular_products','best_sellers'])) continue;
    echo "=== Section: {$section['type']} ===" . PHP_EOL;
    foreach (($section['items'] ?? []) as $item) {
        if (!isset($item['product'])) continue;
        $p = $item['product'];
        $promoters = $p['promoters'] ?? 'KEY_MISSING';
        $promotersStr = is_array($promoters) ? json_encode($promoters) : $promoters;
        echo "  [{$p['id']}] {$p['name']} => promoters: {$promotersStr}" . PHP_EOL;
    }
}
