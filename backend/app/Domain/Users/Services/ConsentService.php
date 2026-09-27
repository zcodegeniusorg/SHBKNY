<?php

namespace App\Domain\Users\Services;

use App\Domain\Users\Models\UserConsent;
use App\Models\LegalPage;
use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Audit\AuditService;
use Illuminate\Database\Eloquent\Collection;

final class ConsentService
{
    /**
     * @return Collection<int, LegalPage>
     */
    public function activeMandatory(): Collection
    {
        return LegalPage::query()
            ->where('is_active', true)
            ->where('is_mandatory', true)
            ->orderBy('key')
            ->get();
    }

    /**
     * السياسات الإلزامية التي ما زال المستخدم بحاجة للموافقة عليها.
     *
     * @return Collection<int, LegalPage>
     */
    public function requiredFor(?User $user): Collection
    {
        if ($user === null) {
            return $this->activeMandatory();
        }

        return $this->activeMandatory()
            ->filter(function (LegalPage $page) use ($user): bool {
                return ! $user->consents()
                    ->where('policy_key', $page->key)
                    ->where('policy_version', (string) $page->version)
                    ->where('consent_type', 'agreement')
                    ->exists();
            })
            ->values();
    }

    /**
     * ابحث عن صفحة قانونية منشورة وإلا أرمِ خطأ تحقق.
     */
    public function resolveActive(string $key): LegalPage
    {
        $page = LegalPage::query()->where('key', $key)->where('is_active', true)->first();

        if ($page === null) {
            throw new ApiException(
                ErrorCode::VALIDATION_ERROR,
                'السياسة غير متاحة حاليًا.',
                ['policy_key' => ['السياسة غير متاحة حاليًا.']],
            );
        }

        return $page;
    }

    /**
     * تحقّق من أن الموافقة مقبولة (نسخة مطابقة + الإلزامية لا تُرفض).
     *
     * @param  array<string, mixed>  $consent
     */
    public function validateOne(LegalPage $page, array $consent): void
    {
        $type = $consent['consent_type'] ?? 'agreement';

        if ((string) $page->version !== (string) ($consent['policy_version'] ?? null)) {
            throw new ApiException(
                ErrorCode::VALIDATION_ERROR,
                'إصدار السياسة غير متطابق.',
                ['policy_version' => ['إصدار السياسة غير متطابق مع النسخة المنشورة.']],
            );
        }

        if (! in_array($type, ['agreement', 'rejection'], true)) {
            throw new ApiException(
                ErrorCode::VALIDATION_ERROR,
                'نوع الموافقة غير صالح.',
                ['consent_type' => ['نوع الموافقة غير صالح.']],
            );
        }

        if ($page->is_mandatory && $type === 'rejection') {
            throw new ApiException(
                ErrorCode::VALIDATION_ERROR,
                'الموافقة على هذه السياسة إلزامية.',
                [$page->key => ['الموافقة على هذه السياسة إلزامية للمتابعة.']],
            );
        }
    }

    /**
     * تحقّق مسبق من قائمة موافقات (بدون كتابة) — يُستخدم قبل إنشاء الحساب.
     *
     * @param  array<int, array<string, mixed>>  $consents
     */
    public function validateConsents(array $consents): void
    {
        $pages = LegalPage::query()->where('is_active', true)->get()->keyBy('key');
        $errors = [];
        $acceptedMandatory = [];

        foreach ($consents as $consent) {
            $page = $pages->get($consent['policy_key'] ?? null);

            if ($page === null) {
                $errors[$consent['policy_key'] ?? 'policy_key'] = ['السياسة غير متاحة حاليًا.'];

                continue;
            }

            $type = $consent['consent_type'] ?? 'agreement';

            if ((string) $page->version !== (string) ($consent['policy_version'] ?? null)) {
                $errors[$consent['policy_key']] = ['إصدار السياسة غير متطابق مع النسخة المنشورة.'];

                continue;
            }

            if (! in_array($type, ['agreement', 'rejection'], true)) {
                $errors[$consent['policy_key']] = ['نوع الموافقة غير صالح.'];

                continue;
            }

            if ($page->is_mandatory && $type === 'agreement') {
                $acceptedMandatory[$page->key] = true;
            } elseif ($page->is_mandatory) {
                $errors[$page->key] = ['الموافقة على هذه السياسة إلزامية للمتابعة.'];
            }
        }

        foreach ($this->activeMandatory() as $page) {
            if (! isset($acceptedMandatory[$page->key])) {
                $errors[$page->key] = ['الموافقة على هذه السياسة إلزامية للمتابعة.'];
            }
        }

        if ($errors !== []) {
            throw new ApiException(
                ErrorCode::VALIDATION_ERROR,
                'تعذّر حفظ الموافقات.',
                $errors,
            );
        }
    }

    /**
     * تسجيل موافقات متعددة (idempotent لكل إصدار) مع سجل تدقيق.
     *
     * @param  array<int, array<string, mixed>>  $consents
     * @return array<int, UserConsent>
     */
    public function recordMany(User $user, array $consents, ?string $ip = null): array
    {
        $this->validateConsents($consents);

        $pages = LegalPage::query()->where('is_active', true)->get()->keyBy('key');
        $recorded = [];

        foreach ($consents as $consent) {
            $page = $pages->get($consent['policy_key']);

            if ($page === null) {
                continue;
            }

            $type = $consent['consent_type'] ?? 'agreement';

            $entry = UserConsent::firstOrCreate(
                [
                    'user_id' => $user->id,
                    'policy_key' => $page->key,
                    'policy_version' => (string) $page->version,
                ],
                [
                    'consent_type' => $type,
                    'consented_at' => now(),
                    'ip' => $ip,
                ],
            );

            if ($entry->wasRecentlyCreated) {
                AuditService::log('user.consent', $entry, [], [
                    'policy_key' => $page->key,
                    'policy_version' => (string) $page->version,
                    'consent_type' => $type,
                ], 'users');
            }

            $recorded[] = $entry;
        }

        return $recorded;
    }
}
