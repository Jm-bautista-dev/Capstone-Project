<?php

namespace App\Http\Controllers;

use inertia\Inertia;

class SalesController extends Controller
{
    public function index()
    {
        return Inertia::render('Sales/Index', []);
    }
}
