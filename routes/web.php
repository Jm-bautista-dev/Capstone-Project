<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\MenuController;
use App\Http\Controllers\SalesController;
use App\Http\Controllers\DeliveryController;
use App\Http\Controllers\InventoryController;
use App\Http\Controllers\PosController;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::get('/dashboard', function () {
    return Inertia::render('dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

// ✅ add your product route here
Route::get('/Menu', [MenuController::class, 'index'])
    ->name('menu.index');

Route::get('/Sales', [SalesController::class, 'index'])
    ->name('sales.index');

Route::get('/Inventory', [InventoryController::class, 'index'])
    ->name('inventory.index');

Route::get('/Delivery', [DeliveryController::class, 'index'])
    ->name('delivery.index');

Route::get('/Pos', [App\Http\Controllers\PosController::class, 'index'])
    ->name('pos.index');

require __DIR__.'/settings.php';

Route::get('/Menu', [MenuController::class, 'index'])->name('menu.index');
Route::post('/Menu', [MenuController::class, 'store'])->name('menu.store');
Route::delete('/Menu/{menu}', [MenuController::class, 'destroy'])->name('menu.destroy');
Route::put('/Menu/{menu}', [MenuController::class, 'update'])->name('menu.update');


