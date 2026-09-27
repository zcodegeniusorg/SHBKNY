<?php

use App\Domain\Identity\Services\ContactHasher;

test('masks emails and phones for display', function () {
    expect(ContactHasher::maskEmail('admin@shbkny.com'))->toBe('ad***@shbkny.com')
        ->and(ContactHasher::maskPhone('1099998888'))->toBe('******8888');
});

test('contact hashing is deterministic and salted', function () {
    expect(ContactHasher::digest('customer@example.com'))
        ->toBe(ContactHasher::digest('customer@example.com'))
        ->and(ContactHasher::digest('customer@example.com'))->not->toBe(hash('sha256', 'customer@example.com'));
});

test('detects email vs phone input', function () {
    expect(ContactHasher::isEmail('a@b.co'))->toBeTrue()
        ->and(ContactHasher::isEmail('1099998888'))->toBeFalse();
});
