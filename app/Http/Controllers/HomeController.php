<?php

namespace App\Http\Controllers;

use App\Services\StatisticsService;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Laravel\Fortify\Features;
use App\Services\CourseService;
use App\Services\CategoryService;
use App\Services\InstructorService;

class HomeController extends Controller
{
    protected $categoryService;
    protected $instructorService;
    protected $courseService;
    protected $statisticsService;

    public function __construct(
        CourseService $courseService, 
        CategoryService $categoryService, 
        InstructorService $instructorService,
        StatisticsService $statisticsService
    ) {
        $this->courseService = $courseService;
        $this->categoryService = $categoryService;
        $this->instructorService = $instructorService;
        $this->statisticsService = $statisticsService;
    }

    //
    function index()
{
    // Fetch data from services
    $stats = $this->statisticsService->getHomePageStats();
    $topCategories = $this->categoryService->getTopCategories();
    $topCourses = $this->courseService->getTopCourses();
    $topInstructors = $this->instructorService->getTopInstructors();

    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
        'stats' => $stats,
        'topCategories' => $topCategories,
        'topCourses' => $topCourses,
        'topInstructors' => $topInstructors,
    ]);
}
}
