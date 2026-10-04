<?php

use App\Models\Influencer;
use App\Models\User;
use App\Support\Influencers\InfluencerNiche;
use App\Support\Influencers\InfluencerStatus;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Role;

/**
 * «إضافة مشهور» و«تعديل ملفه» من لوحة الأدمن.
 *
 * كان `CreateInfluencerAccountRequest::authorize()` يستخدم
 * `can('createAccount')` **بلا موديل**، فلا يستطيع الـGate مطابقة القدرة على
 * `Influencer` فيعود `false` دائماً ⇒ زر الإضافة يردّ «This action is
 * unauthorized» حتى على `super_admin`. ولأن `searchUsers`/`createUser`
 * يمرّران `Influencer::class` فيعملان، فالخلل كان محسوساً في خطوة واحدة
 * فقط: البحث ينجح، الضغط على «إضافة» يرفض.
 */
uses(RefreshDatabase::class);

beforeEach(function () {
    foreach (['super_admin', 'marketing', 'moderation'] as $role) {
        Role::findOrCreate($role, 'web');
    }
});

function managerUser(string $role = 'super_admin'): User
{
    $user = User::factory()->create();
    $user->assignRole($role);

    return $user->givePermissionTo('influencers.manage') ?? $user;
}

function customerUser(): User
{
    return User::factory()->create();
}

test('a permitted admin can create an influencer for a chosen user', function () {
    $admin = managerUser();
    $target = customerUser();

    $this->actingAs($admin)
        ->postJson('/api/v1/admin/influencers', [
            'user_id' => $target->id,
            'username' => 'picked_by_admin',
            'display_name' => 'مشهور مختار',
            'niche' => InfluencerNiche::Tech->value,
        ])
        ->assertCreated()
        ->assertJsonPath('data.username', 'picked_by_admin')
        ->assertJsonPath('data.display_name', 'مشهور مختار')
        /* الملف يُنشأ نيابةً ⇒ `is_unclaimed` وصاحب الحساب يستطيع الاستلام. */
        ->assertJsonPath('data.is_unclaimed', true);

    $this->assertDatabaseHas('influencers', [
        'user_id' => $target->id,
        'username' => 'picked_by_admin',
        'created_by_user_id' => $admin->id,
        'claimed_at' => null,
    ]);
});

test('the account creator is the chosen user and not the acting admin', function () {
    $admin = managerUser();
    $target = customerUser();

    $this->actingAs($admin)->postJson('/api/v1/admin/influencers', [
        'user_id' => $target->id,
        'username' => 'right_owner',
        'display_name' => 'صاحب الحساب الصحيح',
    ])->assertCreated();

    $influencer = Influencer::query()->where('username', 'right_owner')->firstOrFail();

    expect($influencer->user_id)->toBe($target->id)
        ->and($influencer->user_id)->not->toBe($admin->id);
});

test('creating an influencer without manage permission is forbidden', function () {
    $moderation = User::factory()->create();
    $moderation->assignRole('moderation');
    $target = customerUser();

    $this->actingAs($moderation)
        ->postJson('/api/v1/admin/influencers', [
            'user_id' => $target->id,
            'username' => 'not_allowed',
            'display_name' => 'ممنوع',
        ])
        ->assertForbidden();

    $this->assertDatabaseMissing('influencers', ['username' => 'not_allowed']);
});

test('creating an influencer for a user who already has one is a conflict', function () {
    $admin = managerUser();
    $target = customerUser();

    Influencer::factory()->create([
        'user_id' => $target->id,
        'status' => InfluencerStatus::Active,
        'username' => 'already_here',
    ]);

    $this->actingAs($admin)
        ->postJson('/api/v1/admin/influencers', [
            'user_id' => $target->id,
            'username' => 'second_try',
            'display_name' => 'مرة ثانية',
        ])
        ->assertStatus(409);
});

test('a missing user id fails validation before touching the table', function () {
    $this->actingAs(managerUser())
        ->postJson('/api/v1/admin/influencers', [
            'username' => 'orphan',
            'display_name' => 'بلا صاحب',
        ])
        ->assertStatus(422);
});

test('the user search returns a default page with no query', function () {
    /*
     * الحقل كان يمسح قائمته تحت حدّ حرفين فيفتح على قائمة بيضاء. الخادم
     * كان يرسل أحدث 10 بدون `search` أصلاً — على الواجهة أن تُستعمل.
     */
    $admin = managerUser();
    customerUser();
    $newest = customerUser();

    $this->actingAs($admin)
        ->getJson('/api/v1/admin/influencers/users/search')
        ->assertOk()
        /* ثلاثة صفوف: حساب الأدمن نفسه + عميلان — لا استثناء للأدمن. */
        ->assertJsonCount(3, 'data')
        /* `latest('id')`: الأحدث أولاً، والأدمن (الأقدم) آخر صف. */
        ->assertJsonPath('data.0.id', $newest->id)
        ->assertJsonPath('data.2.id', $admin->id);
});

test('the user search filters by name and email', function () {
    $admin = managerUser();
    customerUser();
    $wanted = customerUser();
    $wanted->update(['email' => 'needle@example.test']);

    $this->actingAs($admin)
        ->getJson('/api/v1/admin/influencers/users/search?search=needle')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.email', 'needle@example.test');
});

test('the user search flags users who already have a profile', function () {
    $admin = managerUser();
    $withProfile = customerUser();
    $withoutProfile = customerUser();

    Influencer::factory()->create([
        'user_id' => $withProfile->id,
        'status' => InfluencerStatus::Active,
        'username' => 'flagged_'.uniqid(),
    ]);

    $this->actingAs($admin)
        ->getJson('/api/v1/admin/influencers/users/search')
        ->assertOk();

    $rows = collect($this->getJson('/api/v1/admin/influencers/users/search')->json('data'))
        ->keyBy('id');

    expect($rows[$withProfile->id]['has_influencer'])->toBeTrue()
        ->and($rows[$withoutProfile->id]['has_influencer'])->toBeFalse();
});

test('a permitted admin can edit a profile display fields', function () {
    $admin = managerUser();
    $influencer = Influencer::factory()->create([
        'user_id' => customerUser()->id,
        'status' => InfluencerStatus::Active,
        'username' => 'before_edit',
    ]);

    $this->actingAs($admin)
        ->putJson("/api/v1/admin/influencers/{$influencer->public_id}", [
            'display_name' => 'الاسم بعد التعديل',
            'bio' => 'نبذة معدّلة من الإدارة',
        ])
        ->assertOk()
        ->assertJsonPath('data.display_name', 'الاسم بعد التعديل');

    $this->assertDatabaseHas('influencers', [
        'id' => $influencer->id,
        'display_name' => 'الاسم بعد التعديل',
    ]);
});

test('editing a profile is forbidden without manage permission', function () {
    $moderation = User::factory()->create();
    $moderation->assignRole('moderation');

    $influencer = Influencer::factory()->create([
        'user_id' => customerUser()->id,
        'status' => InfluencerStatus::Active,
        'username' => 'no_edit_'.uniqid(),
    ]);

    $this->actingAs($moderation)
        ->putJson("/api/v1/admin/influencers/{$influencer->public_id}", [
            'display_name' => 'محاولة ممنوعة',
        ])
        ->assertForbidden();
});

test('editing a profile does not change status or curation', function () {
    $admin = managerUser();
    $influencer = Influencer::factory()->create([
        'user_id' => customerUser()->id,
        'status' => InfluencerStatus::PendingReview,
        'username' => 'keeps_state_'.uniqid(),
        'is_hidden' => true,
    ]);

    $this->actingAs($admin)
        ->putJson("/api/v1/admin/influencers/{$influencer->public_id}", [
            'display_name' => 'تعديل بسيط',
        ])
        ->assertOk();

    $this->assertDatabaseHas('influencers', [
        'id' => $influencer->id,
        'display_name' => 'تعديل بسيط',
        /* تعديل بيانات ≠ قرار مراجعة: الحالة والإخفاء لا يتحرّكان. */
        'status' => InfluencerStatus::PendingReview->value,
        'is_hidden' => true,
    ]);
});

test('an admin edit still validates the username rules', function () {
    $admin = managerUser();
    $influencer = Influencer::factory()->create([
        'user_id' => customerUser()->id,
        'status' => InfluencerStatus::Active,
        'username' => 'valid_before_'.uniqid(),
    ]);

    $this->actingAs($admin)
        ->putJson("/api/v1/admin/influencers/{$influencer->public_id}", [
            'username' => 'اسم عربي مرفوض',
        ])
        ->assertStatus(422);
});

test('the owner can still edit through their own endpoint after an admin edit', function () {
    $owner = customerUser();
    $admin = managerUser();
    $influencer = Influencer::factory()->create([
        'user_id' => $owner->id,
        'status' => InfluencerStatus::Active,
        'username' => 'shared_edit_'.uniqid(),
    ]);

    $this->actingAs($admin)->putJson("/api/v1/admin/influencers/{$influencer->public_id}", [
        'display_name' => 'عدّلها الإدارة',
    ])->assertOk();

    $this->actingAs($owner)->putJson("/api/v1/account/influencer/{$influencer->public_id}", [
        'bio' => 'نبذة من صاحب الحساب',
    ])->assertOk();

    $this->assertDatabaseHas('influencers', [
        'id' => $influencer->id,
        'display_name' => 'عدّلها الإدارة',
        'bio' => 'نبذة من صاحب الحساب',
    ]);
});
