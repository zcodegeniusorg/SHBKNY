<?php

namespace Database\Factories;

use App\Models\Store;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Store>
 */
class StoreFactory extends Factory
{
    protected $model = Store::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'name' => fake()->unique()->company(),
            'slug' => function (array $attributes) {
                return Str::slug($attributes['name'].'-'.Str::lower(Str::random(4)));
            },
            'description' => fake()->sentence(),
            'full_description' => fake()->paragraph(),
            'status' => 'active',
            'country' => 'kw',
            'region' => 'kuwait-city',
            'contact_email' => fake()->unique()->safeEmail(),
            'contact_phone' => fake()->numerify('5#######'),
            'whatsapp' => fake()->numerify('5#######'),
            'socials' => ['instagram' => 'https://instagram.com/example'],
            'business_hours' => ['saturday' => ['09:00', '18:00']],
            'shipping_policy' => fake()->paragraph(),
            'return_policy' => fake()->paragraph(),
            'replacement_policy' => fake()->paragraph(),
            'warranty_policy' => fake()->paragraph(),
            'commercial_registration' => fake()->numerify('#######'),
        ];
    }
}
