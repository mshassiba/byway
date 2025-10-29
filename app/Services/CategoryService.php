<?php

namespace App\Services;

use App\Models\Category;

class CategoryService
{
    public static function getTopCategories()
    {
        return Category::select('id', 'name', 'icon') // select only these columns
            ->withCount('courses')                    // adds courses_count
            ->orderByDesc('courses_count')
            ->take(4)
            ->get()
            ->map(function ($category) {
                return [
                    'id' => $category->id,
                    'name' => $category->name,
                    'icon' => $category->icon,
                    'courses' => $category->courses_count . ' Courses', // format like "14 Courses"
                ];
            });
    }
}
