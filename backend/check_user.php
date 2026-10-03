<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

$influencer = App\Models\Influencer::with('user')->first();
if ($influencer) {
    echo 'Influencer user ID: ' . $influencer->user_id . PHP_EOL;
    if ($influencer->user) {
        echo 'User email: ' . $influencer->user->email . PHP_EOL;
    }
}
$ahmed = App\Models\User::where('email', 'like', 'ah%@gmail.com')->first();
if ($ahmed) {
    echo 'Ahmed User ID: ' . $ahmed->id . ', Email: ' . $ahmed->email . ', Avatar: ' . $ahmed->avatar_path . PHP_EOL;
}
