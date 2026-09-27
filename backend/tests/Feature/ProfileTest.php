<?php

use App\Domain\Identity\Services\ContactHasher;
use App\Models\AuditLog;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\Support\ApiContract;

uses(RefreshDatabase::class);

test('profile show returns the current user with masked contacts', function () {
    $user = User::factory()->create([
        'name' => 'عميل تجريبي',
        'country' => 'KW',
        'region' => 'حولي',
    ]);

    $response = $this->actingAs($user)->getJson('/api/v1/profile');

    $response->assertOk()
        ->assertJsonPath('data.id', $user->id)
        ->assertJsonPath('data.name', 'عميل تجريبي')
        ->assertJsonPath('data.country', 'KW')
        ->assertJsonPath('data.region', 'حولي')
        ->assertJsonPath('data.roles.0', 'customer')
        ->assertJsonPath('data.email', ContactHasher::maskEmail($user->email));

    ApiContract::assertValid($response);
});

test('profile update persists changes and logs an audit entry', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->putJson('/api/v1/profile', [
        'name' => 'اسم جديد',
        'locale' => 'en',
        'currency' => 'USD',
        'country' => 'KW',
        'notification_preferences' => ['marketing' => true],
    ])->assertOk()
        ->assertJsonPath('data.name', 'اسم جديد')
        ->assertJsonPath('data.locale', 'en')
        ->assertJsonPath('data.currency', 'usd')
        ->assertJsonPath('data.country', 'KW')
        ->assertJsonPath('data.roles.0', 'customer');

    expect(AuditLog::where('action', 'profile.update')->where('entity_id', (string) $user->id)->count())->toBe(1);
});

test('profile update rejects invalid locale or currency', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->putJson('/api/v1/profile', ['locale' => 'fr'])->assertStatus(422);
    $this->actingAs($user)->putJson('/api/v1/profile', ['currency' => 'XYZ'])->assertStatus(422);
});

test('avatar upload stores the file and replaces the previous avatar', function () {
    Storage::fake('public');

    $user = User::factory()->create();

    $this->actingAs($user)->postJson('/api/v1/profile/avatar', [
        'avatar' => UploadedFile::fake()->image('avatar.png'),
    ])->assertOk()
        ->assertJsonPath('data.avatar_url', fn ($url) => str_contains((string) $url, '/avatars/'));

    $this->assertNotNull($user->fresh()->avatar_path);
    Storage::disk('public')->assertExists($user->fresh()->avatar_path);
    expect(AuditLog::where('action', 'user.avatar.upload')->exists())->toBeTrue();

    $oldPath = $user->fresh()->avatar_path;

    $this->actingAs($user)->postJson('/api/v1/profile/avatar', [
        'avatar' => UploadedFile::fake()->image('avatar2.png'),
    ])->assertOk();

    Storage::disk('public')->assertMissing($oldPath);
});

test('avatar upload rejects non-image files', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->postJson('/api/v1/profile/avatar', [
        'avatar' => UploadedFile::fake()->create('file.pdf', 100, 'application/pdf'),
    ])->assertStatus(422);
});

test('avatar delete removes the stored file', function () {
    Storage::fake('public');

    $user = User::factory()->create(['avatar_path' => 'avatars/old.png']);
    Storage::disk('public')->put('avatars/old.png', 'x');

    $this->actingAs($user)->deleteJson('/api/v1/profile/avatar')->assertOk();

    expect($user->fresh()->avatar_path)->toBeNull()
        ->and(AuditLog::where('action', 'user.avatar.delete')->exists())->toBeTrue();
    Storage::disk('public')->assertMissing('avatars/old.png');
});

test('profile endpoints require authentication', function () {
    $this->getJson('/api/v1/profile')->assertStatus(401);
    $this->postJson('/api/v1/profile/avatar')->assertStatus(401);
});
