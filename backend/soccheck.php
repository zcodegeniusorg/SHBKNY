<?php

declare(strict_types=1);

use App\Models\Influencer;
use App\Models\User;
use Illuminate\Contracts\Http\Kernel;
use Illuminate\Http\Request;

require __DIR__.'/vendor/autoload.php';

$app = require_once __DIR__.'/bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();
$kernel = $app->make(Kernel::class);

$tag = uniqid();
$user = User::factory()->create(['email' => "http_{$tag}@x.test"]);
$token = $user->createToken('t')->plainTextToken;

$request = Request::create('/api/v1/account/influencer', 'POST', [
    'username' => "http_{$tag}",
    'display_name' => 'http',
    'niche' => 'fashion',
], [], [], ['HTTP_ACCEPT' => 'application/json', 'HTTP_AUTHORIZATION' => 'Bearer '.$token]);

$response = $kernel->handle($request);

echo 'STATUS: '.$response->getStatusCode().PHP_EOL;
echo 'BODY: '.$response->getContent().PHP_EOL;

$row = Influencer::query()->where('user_id', $user->id)->firstOrFail();
echo 'DB status: '.$row->status->value.PHP_EOL;
