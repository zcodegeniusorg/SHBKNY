<?php

$base = dirname(__DIR__);
require $base.'/vendor/autoload.php';

$app = require $base.'/bootstrap/app.php';
$app->make(Kernel::class)->bootstrap();

use App\Models\Category;
use App\Models\HomeSection;
use App\Models\Product;
use Illuminate\Contracts\Console\Kernel;

echo "=== HOME SECTIONS ===\n";
foreach (HomeSection::with('items')->orderBy('order')->get() as $s) {
    echo $s->slug.' (visible='.($s->is_visible ? '1' : '0').') items='.$s->items->count()."\n";
    foreach ($s->items as $i) {
        echo '   '.$i->type->value.' -> entity_id='.$i->entity_id."\n";
    }
}

echo "\n=== CATEGORIES ===\n";
foreach (Category::all() as $c) {
    echo $c->id.' | '.$c->name.' | active='.($c->is_active ? '1' : '0').' | slug='.$c->slug."\n";
}

echo "\n=== PRODUCTS ===\n";
foreach (Product::all() as $p) {
    echo $p->id.' | '.$p->name.' | status='.$p->status.' | category_id='.($p->category_id ?? 'null').' | pivotCats='.$p->categories()->count()."\n";
}
