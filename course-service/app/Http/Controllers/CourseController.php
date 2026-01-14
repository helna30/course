<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Course;

class CourseController extends Controller
{
    public function store(Request $request)
    {
        $this->validate($request, [
            'judul_kursus' => 'required',
            'deskripsi' => 'required'
        ]);

        $course = Course::create([
            'title' => $request->judul_kursus,
            'description' => $request->deskripsi
        ]);

        return response()->json($course, 201);
    }

    public function index()
    {
        return response()->json(Course::all(), 200);
    }
}

