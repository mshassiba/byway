<?php

namespace Database\Factories;

use App\Models\User;
use App\Models\Course;
use App\Models\Instructor;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Rating>
 */
class RatingFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        // randomly attach to a course or instructor
        $rateableType = fake()->randomElement([
            \App\Models\Course::class,
            \App\Models\Instructor::class,
        ]);
        $rateable = $rateableType::inRandomOrder()->first() ?? $rateableType::factory()->create();

        return [
            'value' => fake()->numberBetween(1, 5),
            'review' => fake()->sentence(8),
            'rateable_id' => $rateable->id,
            'rateable_type' => $rateableType,
            'user_id' => User::inRandomOrder()->first()?->id ?? User::factory(),
        ];
    }
}
