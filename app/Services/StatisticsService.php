<?php

namespace App\Services;

use App\Models\User;
use App\Models\Course;
use App\Models\Rating;
use App\Models\Instructor;

class StatisticsService
{
    public static function getHomePageStats(): array
    {
        $coursesCount = Course::count();
        $studentsCount = User::count();
        $mentorsCount = Instructor::count();
        $reviewsCount = Rating::count();

        return [
            [
                'value' => $coursesCount,
                'description' => "Courses by our best mentors",
            ],
            [
                'value' => $studentsCount,
                'description' => "Students enrolled globally",
            ],
            [
                'value' => $mentorsCount,
                'description' => "Expert mentors available",
            ],
            [
                'value' => $reviewsCount,
                'description' => "Positive reviews from learners",
            ],
        ];
    }
}