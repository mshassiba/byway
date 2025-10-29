<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Category>
 */
class CategoryFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        static $index = 0;
        $name = 'Category ' . chr(65 + $index++); // Category A, B, C...

        return [
            'name' => $name,
            'icon' => fake()->randomElement([
                '/assets/astrology_icon.svg',
                '/assets/developement_icon.svg',
                '/assets/marketing_icon.svg',
                '/assets/physincs_icon.svg'
            ]),
        ];
    }
}
