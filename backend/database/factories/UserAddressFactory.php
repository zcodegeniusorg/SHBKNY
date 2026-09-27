<?php

namespace Database\Factories;

use App\Domain\Users\Models\UserAddress;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<UserAddress>
 */
class UserAddressFactory extends Factory
{
    protected $model = UserAddress::class;

    public function definition(): array
    {
        return [
            'label' => fake()->randomElement(['home', 'office', 'other']),
            'name' => fake()->name(),
            'phone' => fake()->numerify('1##########'),
            'address_line1' => fake()->streetAddress(),
            'address_line2' => fake()->secondaryAddress(),
            'city' => fake()->city(),
            'region' => fake()->state(),
            'country' => 'KW',
            'postal_code' => null,
            'latitude' => null,
            'longitude' => null,
            'is_default' => false,
        ];
    }

    public function default(): static
    {
        return $this->state(fn (array $attributes) => ['is_default' => true]);
    }
}
