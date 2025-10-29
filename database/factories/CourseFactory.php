<?php

namespace Database\Factories;

use App\Models\Category;
use App\Models\Instructor;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Course>
 */
class CourseFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        static $index = 0;
        $name = 'Course ' . chr(65 + $index++); // Course A, B, C...

        return [
            'name' => $name,
            'instructor_id' => Instructor::inRandomOrder()->first()?->id ?? Instructor::factory(),
            'category_id' => Category::inRandomOrder()->first()?->id ?? Category::factory(), // random existing category
            'level' => fake()->randomElement(['Beginner', 'Intermediate', 'Advanced']),
            'original_price' => fake()->randomFloat(2, 20, 200),
            'description' => fake()->paragraph(),
            'bio' => fake()->sentence(10),
            'certification' => fake()->boolean() ? 'Certified Course' : null,
            'languages' => fake()->randomElement(['English', 'Arabic', 'Spanish']),
            'image_path' => '/assets/top_courses_default_image.png',
        ];
    }
}
