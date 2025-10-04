<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\API\BlogController;


// ================== PUBLIC ROUTES ================== //
Route::post('login', [AuthController::class,'login']);  
Route::get('home', [BlogController::class,'home']);  
Route::get('blogs', [BlogController::class,'index']);  
Route::get('blogs/{slug}', [BlogController::class,'show']);  

// ================== ADMIN ROUTES (with Token Middleware) ================== //
Route::middleware('auth.token')->prefix('admin')->group(function () {
    Route::post('logout',[AuthController::class,'logout']);
    Route::get('blogs', [BlogController::class,'index']);     // GET semua blog
    Route::post('blogs', [BlogController::class,'store']);    // CREATE
    Route::get('blogs/{id}', [BlogController::class,'show']); // READ detail by ID
    Route::put('blogs/{id}', [BlogController::class,'update']); // UPDATE
    Route::delete('blogs/{id}', [BlogController::class,'destroy']); // DELETE
});
