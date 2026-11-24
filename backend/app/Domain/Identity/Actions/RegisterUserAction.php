<?php

namespace App\Domain\Identity\Actions;

use App\Domain\Identity\Services\ContactHasher;
use App\Domain\Identity\Services\OtpService;
use App\Domain\Identity\Services\TokenIssuer;
use App\Domain\Users\Services\ConsentService;
use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Api\ErrorCode;
use App\Support\Audit\AuditService;
use Illuminate\Database\QueryException;

final class RegisterUserAction
{
    public function __construct(
        private readonly OtpService $otp,
        private readonly ConsentService $consents,
        private readonly TokenIssuer $tokens,
    ) {}

    /**
     * @param  array<string, mixed>  $data
     * @return array{user: User, otp: array<string, mixed>, contact: string}
     */
    public function run(array $data): array
    {
        $contact = $data['email'] ?? $data['phone'] ?? null;

        if ($contact === null) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'أدخل البريد الإلكتروني أو رقم الهاتف.');
        }

        // تحقق مسبق من الموافقات قبل إنشاء الحساب حتى لا يُمنَع التسجيل بعد الإنشاء.
        $this->consents->validateConsents($data['consents'] ?? []);

        try {
            $user = User::query()->create([
                'name' => $data['name'],
                'email' => $data['email'] ?? null,
                'phone' => $data['phone'] ?? null,
                'email_hash' => isset($data['email']) ? ContactHasher::digest($data['email']) : null,
                'phone_hash' => isset($data['phone']) ? ContactHasher::digest($data['phone']) : null,
                'password' => $data['password'],
                'is_active' => true,
                'locale' => $data['locale'] ?? config('api.default_locale'),
                'currency' => strtolower($data['currency'] ?? config('api.default_currency')),
            ]);
        } catch (QueryException) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'البريد الإلكتروني أو رقم الهاتف مسجّل مسبقًا.', ['contact' => ['مسجّل مسبقًا']]);
        }

        $user->assignRole(User::ROLE_CUSTOMER);

        if (($data['consents'] ?? []) !== []) {
            $this->consents->recordMany($user, $data['consents'], request()->ip());
        }

        AuditService::log('user.register', $user, [], ['roles' => $user->getRoleNames()->values()->all()], 'identity');

        if (! config('identity.verification_required')) {
            $user->forceFill(['last_login_at' => now()])->save();
            $issued = $this->tokens->issue($user);
            AuditService::log('auth.login', $user, [], ['via' => 'register', 'verification' => 'skipped'], 'identity');

            return [
                'user' => $user,
                'otp' => null,
                'contact' => $contact,
                'token' => $issued['token'],
            ];
        }

        return [
            'user' => $user,
            'otp' => $this->otp->issue('register', $contact),
            'contact' => $contact,
        ];
    }
}
