<?php

namespace App\Http\Controllers;


use inertia\Inertia;

class PosController extends Controller
{
    public function index()
    {
        return Inertia::render('Pos/Index', []);
    }
}
