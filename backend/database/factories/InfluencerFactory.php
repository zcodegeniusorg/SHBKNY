<?php

namespace Database\Factories;

use App\Models\Influencer;
use App\Models\User;
use App\Support\Influencers\InfluencerNiche;
use App\Support\Influencers\InfluencerStatus;
use App\Support\Influencers\InfluencerTier;
use App\Support\Influencers\InfluencerVerificationStatus;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Influencer>
 */
class InfluencerFactory extends Factory
{
    protected $model = Influencer::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'username' => Str::lower(fake()->unique()->bothify('user_####??')),
            'display_name' => fake()->name(),
            'bio' => fake()->paragraph(),
            'country_code' => 'KW',
            'niche' => fake()->randomElement(InfluencerNiche::cases())->value,
            'followers_count' => fake()->numberBetween(1_000, 900_000),
            'engagement_rate' => fake()->randomFloat(2, 0.5, 12),
            'primary_platform' => fake()->randomElement(['instagram', 'tiktok', 'youtube', 'snapchat']),
            /*
             * **معرّف خام لا رابط**: `SocialLinksSanitizer` يولّد الرابط عند
             * العرض. تخزين رابط كامل هنا كان يُنتج في `InfluencerPublicResource`
             * رابطًا مطروحًا مرتين: `https://instagram.com/https://instagram.com/x`.
             */
            'social_links' => ['instagram' => Str::lower(fake()->userName())],
            'status' => InfluencerStatus::Active,
            'verification_status' => InfluencerVerificationStatus::Unverified,
            'tier' => InfluencerTier::New,
            'is_hidden' => false,
            'is_featured' => false,
            'platform_rank' => 0,
            'joined_at' => now(),
        ];
    }

    /* ————— Cases تُقابل الحالات والقواعد ————— */

    public function draft(): static
    {
        return $this->state(fn (): array => [
            'status' => InfluencerStatus::Draft,
            'joined_at' => null,
        ]);
    }

    public function pendingReview(): static
    {
        return $this->state(fn (): array => ['status' => InfluencerStatus::PendingReview]);
    }

    public function active(): static
    {
        return $this->state(fn (): array => [
            'status' => InfluencerStatus::Active,
            'joined_at' => now(),
        ]);
    }

    public function rejected(): static
    {
        return $this->state(fn (): array => ['status' => InfluencerStatus::Rejected]);
    }

    public function suspended(): static
    {
        return $this->state(fn (): array => [
            'status' => InfluencerStatus::Suspended,
            'is_hidden' => true,
        ]);
    }

    /** ما يراه الزائر: نشط وغير مخفي [43]. */
    public function visible(): static
    {
        return $this->active()->state(fn (): array => ['is_hidden' => false]);
    }

    /** مخفي بقرار المنصة — يختفي عن كل الاستعلامات العامة. */
    public function hiddenByPlatform(): static
    {
        return $this->state(fn (): array => [
            'is_hidden' => true,
            'hidden_reason' => 'قرار تحريري',
        ]);
    }

    public function featured(int $rank = 0): static
    {
        return $this->state(fn (): array => [
            'is_featured' => true,
            'platform_rank' => $rank,
        ]);
    }

    public function tier(InfluencerTier $tier): static
    {
        return $this->state(fn (): array => ['tier' => $tier]);
    }

    public function verified(): static
    {
        return $this->state(fn (): array => [
            'verification_status' => InfluencerVerificationStatus::Verified,
        ]);
    }

    public function niche(InfluencerNiche $niche): static
    {
        return $this->state(fn (): array => ['niche' => $niche]);
    }

    /** حساب أنشأه الأدمن ولم يستلمه صاحبه. */
    public function unclaimed(): static
    {
        return $this->state(fn (): array => [
            'created_by_user_id' => User::factory(),
            'claimed_at' => null,
        ]);
    }
}
