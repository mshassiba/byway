<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Instructor>
 */
class InstructorFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        static $index = 0;
        $name = 'Instructor ' . chr(65 + $index++); // Instructor A, B...

        return [
            'name' => $name,
            'speciality' => fake()->randomElement(['AI', 'Web Development', 'Math', 'FPGA']),
            'bio' => fake()->sentence(12),
            'image_path' => '/assets/top_instructor_default_image.png',
        ];
    }
}
