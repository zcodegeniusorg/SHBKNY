<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/**
 * @extends Factory<User>
 */
class UserFactory extends Factory
{
    protected static ?string $password;

    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'email' => fake()->unique()->safeEmail(),
            'email_hash' => fn (array $attributes) => hash('sha256', $attributes['email']),
            'email_verified_at' => now(),
            'phone' => fake()->unique()->numerify('1##########'),
            'phone_hash' => fn (array $attributes) => isset($attributes['phone']) ? hash('sha256', $attributes['phone']) : null,
            'phone_verified_at' => now(),
            'is_active' => true,
            'locale' => 'ar',
            'currency' => 'egp',
            'password' => static::$password ??= Hash::make('password'),
            'remember_token' => Str::random(10),
        ];
    }

    public function configure(): static
    {
        return $this->afterCreating(function (User $user): void {
            $user->assignRole(User::ROLE_CUSTOMER);
        });
    }

    /**
     * @param  list<string>  $roles  أسماء أدوار Spatie.
     */
    public function withRoles(array $roles): static
    {
        return $this->afterCreating(function (User $user) use ($roles): void {
            $user->syncRoles($roles);
        });
    }

    public function admin(): static
    {
        return $this->withRoles(['super_admin']);
    }

    public function unverified(): static
    {
        return $this->state(fn (array $attributes) => [
            'email_verified_at' => null,
            'phone_verified_at' => null,
        ]);
    }

    public function inactive(): static
    {
        return $this->state(fn (array $attributes) => ['is_active' => false]);
    }
}
