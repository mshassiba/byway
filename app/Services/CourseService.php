<?php

namespace App\Services;

use App\Models\Course;

class CourseService
{
    public static function getTopCourses()
    {
        return Course::with(['instructor', 'chapters.lectures'])
            ->inRandomOrder()
            ->take(4)
            ->get()
            ->map(function ($course) {
                // Total lectures
                $totalLectures = $course->chapters->sum(function ($chapter) {
                    return $chapter->lectures->count();
                });

                // Total hours (sum of lecture durations in minutes → convert to hours)
                $totalMinutes = $course->chapters->sum(function ($chapter) {
                    return $chapter->lectures->sum('duration');
                });
                $totalHours = round($totalMinutes / 60); // convert minutes to hours

                return [
                    'id' => $course->id,
                    'image' => $course->image_path ?? '/assets/top_courses_default_image.png',
                    'title' => $course->name,
                    'author' => $course->instructor->name ?? 'Unknown Instructor',
                    'rating' => 4,        // constant for now
                    'reviews' => 1200,    // constant for now
                    'hours' => $totalHours,
                    'lectures' => $totalLectures,
                    'level' => $course->level ?? 'Beginner',
                    'price' => $course->original_price ? '$'.$course->original_price : '$0.00',
                ];
            });
    }
}
