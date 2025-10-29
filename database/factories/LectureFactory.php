<?php

namespace Database\Factories;

use App\Models\Course;
use App\Models\Chapter;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Lecture>
 */
class LectureFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        static $lectureCount = [];

        // Ensure a valid chapter exists
        $chapter = Chapter::inRandomOrder()->first() ?? Chapter::factory()->create();

        $chapterId = $chapter->id;

        // Count lectures per chapter (no gaps)
        $lectureCount[$chapterId] = ($lectureCount[$chapterId] ?? 0) + 1;
        $lectureIndex = $lectureCount[$chapterId];

        return [
            'chapter_id' => $chapterId,
            'title' => "Lecture {$chapterId}-{$lectureIndex}", // e.g., Lecture 1-1, Lecture 2-3
            'duration' => fake()->numberBetween(10, 90),
        ];
    }
}
