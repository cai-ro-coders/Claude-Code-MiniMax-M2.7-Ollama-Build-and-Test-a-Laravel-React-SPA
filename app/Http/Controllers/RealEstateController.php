<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RealEstateController extends Controller
{
    public function index()
    {
        return inertia('real-estate');
    }
}