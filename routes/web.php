<?php

use Inertia\Inertia;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\HomeController;

Route::get('/', [HomeController::class, 'index'])->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

Route::get('/courses', function () {
    return Inertia::render('courses/CoursesListing');
})->name('courses.listing');

Route::get('/course-page', function () {
    return Inertia::render('courses/CoursePage');
})->name('courses.page');

require __DIR__.'/settings.php';
