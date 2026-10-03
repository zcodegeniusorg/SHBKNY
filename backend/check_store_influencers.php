<?php
require __DIR__ . '/vendor/autoload.php';
$app = require __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(\Illuminate\Contracts\Http\Kernel::class);

$rows = \App\Models\StoreInfluencer::with(['influencer', 'store'])->limit(10)->get();
echo "Total store_influencer rows: " . \App\Models\StoreInfluencer::count() . "\n\n";
foreach ($rows as $r) {
    echo "Store: " . ($r->store ? $r->store->name : 'NULL')
        . " | Influencer: " . ($r->influencer ? $r->influencer->username : 'NULL')
        . " | is_hidden=" . ($r->is_hidden ? '1' : '0')
        . " | is_featured=" . ($r->is_featured ? '1' : '0')
        . "\n";
}
