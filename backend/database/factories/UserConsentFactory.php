<?php

namespace Database\Factories;

use App\Domain\Users\Models\UserConsent;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<UserConsent>
 */
class UserConsentFactory extends Factory
{
    protected $model = UserConsent::class;

    public function definition(): array
    {
        return [
            'policy_key' => 'privacy_policy',
            'policy_version' => '1',
            'consent_type' => 'agreement',
            'consented_at' => now(),
            'ip' => fake()->ipv4(),
        ];
    }
}
