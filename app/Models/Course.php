<?php

namespace App\Models;

use App\Models\Rating;
use App\Models\Chapter;
use App\Models\Category;
use App\Models\Instructor;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Course extends Model
{
    /** @use HasFactory<\Database\Factories\CourseFactory> */
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'name',
        'instructor_id',
        'level',
        'original_price',
        'description',
        'bio',
        'certification',
        'languages',
    ];

    public function instructor()
    {
        return $this->belongsTo(Instructor::class);
    }

    public function chapters()
    {
        return $this->hasMany(Chapter::class);
    }

    public function ratings()
    {
        return $this->morphMany(Rating::class, 'rateable');
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }
}
