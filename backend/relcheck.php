<?php

declare(strict_types=1);

use App\Models\Influencer;
use App\Models\InfluencerCategory;
use App\Models\InfluencerStatusHistory;
use App\Models\Store;
use App\Models\StoreInfluencer;
use App\Models\User;
use App\Models\UsernameRedirect;
use Illuminate\Support\Facades\Schema;

require __DIR__.'/vendor/autoload.php';

$app = require_once __DIR__.'/bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

$models = [
    Influencer::class,
    InfluencerCategory::class,
    InfluencerStatusHistory::class,
    StoreInfluencer::class,
    UsernameRedirect::class,
];

foreach ($models as $class) {
    /** @var \Illuminate\Database\Eloquent\Model $m */
    $m = new $class;
    printf(
        "%-26s table=%-30s %s%s",
        class_basename($class),
        $m->getTable(),
        Schema::hasTable($m->getTable()) ? 'OK' : 'MISSING',
        PHP_EOL,
    );
}

echo "\n--- relations (كلها eager-load حقيقية) ---\n";

$tag = uniqid();

$owner = User::factory()->create(['email' => "rel_o_{$tag}@x.test"]);
$storeOwner = User::factory()->create(['email' => "rel_s_{$tag}@x.test"]);

$i = Influencer::factory()->create([
    'user_id' => $owner->id,
    'username' => "rel_{$tag}",
]);

$cat = InfluencerCategory::query()->create(['name' => 'تقنية', 'slug' => "tech-{$tag}"]);
$i->categories()->attach($cat->id);

$store = Store::query()->create([
    'name' => 'متجر فحص',
    'slug' => "rel-store-{$tag}",
    'user_id' => $storeOwner->id,
    'status' => 'active',
]);

$row = StoreInfluencer::query()->create(['store_id' => $store->id, 'influencer_id' => $i->id]);
$row->store->touch();
$row->influencer->touch();

foreach (['user', 'creator', 'categories', 'statusHistory', 'stores', 'oldUsernames'] as $rel) {
    try {
        $i->load($rel);
        printf("  Influencer.%-16s OK%s", $rel, PHP_EOL);
    } catch (Throwable $e) {
        printf("  Influencer.%-16s FAIL %s%s", $rel, substr($e->getMessage(), 0, 140), PHP_EOL);
    }
}

try {
    $cat->load('influencers');
    echo "  InfluencerCategory.influencers OK\n";
} catch (Throwable $e) {
    echo '  InfluencerCategory.influencers FAIL '.substr($e->getMessage(), 0, 140)."\n";
}

try {
    $row->load('store');
    echo "  StoreInfluencer.store OK\n";
} catch (Throwable $e) {
    echo '  StoreInfluencer.store FAIL '.substr($e->getMessage(), 0, 140)."\n";
}

/* cleanup */
$row->delete();
$i->categories()->detach($cat->id);
$cat->delete();
$store->delete();
$i->delete();
$owner->delete();
$storeOwner->delete();
