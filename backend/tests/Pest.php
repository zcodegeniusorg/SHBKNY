<?php

use Tests\TestCase;

uses(TestCase::class)->in('Feature', 'Unit');

if (! function_exists('makeTestStore')) {
    /** متجر نشط بمالك جديد (لا يوجد Store factory في المشروع). */
    function makeTestStore(array $overrides = []): App\Models\Store
    {
        return App\Models\Store::create(array_merge([
            'user_id' => App\Models\User::factory()->create()->id,
            'name' => 'متجر '.uniqid(),
            'slug' => 'store-'.uniqid(),
            'status' => 'active',
        ], $overrides));
    }
}
