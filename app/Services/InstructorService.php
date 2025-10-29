<?php

namespace App\Services;

use App\Models\Instructor;

class InstructorService
{
    public static function getTopInstructors()
    {
        return Instructor::inRandomOrder()   // pick randomly
            ->take(5)
            ->get()
            ->map(function ($instructor) {
                return [
                    'id' => $instructor->id,
                    'image' => $instructor->image_path,
                    'name' => $instructor->name,
                    'speciality' => $instructor->speciality ?? 'UI/UX Designer',
                    'rating' => 4.9,      // constant for now
                    'students' => 2400,   // constant for now
                ];
            });
    }
}
