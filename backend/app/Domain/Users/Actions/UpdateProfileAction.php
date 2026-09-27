<?php

namespace App\Domain\Users\Actions;

use App\Models\User;
use App\Support\Audit\AuditService;

final class UpdateProfileAction
{
    /**
     * مفاتيح إعدادات الإشعارات المسموح بها (تُفلتر حمايةً من مفاتيح عشوائية).
     */
    private const array ALLOWED_NOTIFICATION_KEYS = [
        'marketing', 'order_updates', 'promotions', 'security',
    ];

    /**
     * @param  array<string, mixed>  $data
     */
    public function run(User $user, array $data): User
    {
        $attributes = [
            'name' => $data['name'] ?? $user->name,
            'locale' => $data['locale'] ?? $user->locale,
            'currency' => strtolower($data['currency'] ?? $user->currency),
        ];

        if (array_key_exists('country', $data)) {
            $attributes['country'] = $data['country'] ? strtoupper($data['country']) : null;
        }

        if (array_key_exists('region', $data)) {
            $attributes['region'] = $data['region'] ?: null;
        }

        if (array_key_exists('notification_preferences', $data)) {
            $attributes['notification_preferences'] = $this->filterPreferences($data['notification_preferences']);
        }

        $before = $user->only([
            'name', 'locale', 'currency', 'country', 'region', 'notification_preferences',
        ]);

        $user->fill($attributes)->save();

        AuditService::log('profile.update', $user, $before, $user->only([
            'name', 'locale', 'currency', 'country', 'region', 'notification_preferences',
        ]), 'users');

        return $user->refresh();
    }

    /**
     * @param  array<string, mixed>|null  $preferences
     * @return array<string, bool>|null
     */
    private function filterPreferences(?array $preferences): ?array
    {
        if ($preferences === null) {
            return null;
        }

        $allowed = collect($preferences)
            ->only(self::ALLOWED_NOTIFICATION_KEYS)
            ->map(fn (mixed $value): bool => (bool) $value)
            ->all();

        return $allowed === [] ? null : $allowed;
    }
}
