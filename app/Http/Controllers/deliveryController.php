<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use inertia\Inertia;

class deliveryController extends Controller
{
    public function index()
    {
        return Inertia::render('Delivery/Index', []);
    }
}
