<?php

use App\Models\LegalPage;
use Database\Seeders\LegalPageSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('default legal pages are seeded as flagged drafts and never overwrite admin edits', function () {
    LegalPage::set('terms', 'شروط المسؤول', 'نص المسؤول', true, 3, true);

    $this->seed(LegalPageSeeder::class);
    $this->seed(LegalPageSeeder::class);

    expect(LegalPage::count())->toBe(4)
        ->and(LegalPage::where('key', 'terms')->first()->content)->toBe('نص المسؤول')
        ->and(LegalPage::where('key', 'privacy')->first()->content)->toContain('مراجعته قانونيًا')
        ->and(LegalPage::where('key', 'privacy')->first()->is_mandatory)->toBeTrue();

    $this->getJson('/api/v1/legal-pages/privacy')->assertOk();
});
