<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

$influencer = App\Models\Influencer::with('user')->first();
if (!$influencer) { echo "No influencer found\n"; exit; }

echo "avatar_path: " . ($influencer->avatar_path ?? 'NULL') . "\n";
echo "cover_path: " . ($influencer->cover_path ?? 'NULL') . "\n";
echo "user_avatar_path: " . ($influencer->user?->avatar_path ?? 'NULL') . "\n";

if ($influencer->avatar_path) {
    echo "Storage URL: " . Illuminate\Support\Facades\Storage::disk('public')->url($influencer->avatar_path) . "\n";
} else {
    echo "No avatar_path set - trying user avatar\n";
    if ($influencer->user?->avatar_path) {
        echo "User avatar_path: " . $influencer->user->avatar_path . "\n";
        echo "Storage URL: " . Illuminate\Support\Facades\Storage::disk('public')->url($influencer->user->avatar_path) . "\n";
    }
}

// Check columns in DB
$cols = \Illuminate\Support\Facades\Schema::getColumnListing('influencers');
echo "\nInfluencer columns: " . implode(', ', $cols) . "\n";

// Check user columns
$ucols = \Illuminate\Support\Facades\Schema::getColumnListing('users');
echo "User columns: " . implode(', ', $ucols) . "\n";
