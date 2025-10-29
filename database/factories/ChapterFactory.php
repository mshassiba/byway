<?php

namespace Database\Factories;

use App\Models\Course;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Chapter>
 */
class ChapterFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        static $chapterCount = [];

        $course = Course::inRandomOrder()->first() ?? Course::factory()->create();
        $courseId = $course->id;

        // Keep count of chapters per course
        $chapterCount[$courseId] = ($chapterCount[$courseId] ?? 0) + 1;
        $chapterIndex = $chapterCount[$courseId];

        return [
            'course_id' => $courseId,
            'title' => "Chapter " . chr(64 + $courseId) . $chapterIndex, // Chapter A1, A2, B1...
        ];
    }
}
