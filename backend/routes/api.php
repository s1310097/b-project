<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\RegisteredUserController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\PasswordResetController;
use App\Http\Controllers\UserController;
use App\Models\User;
/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application.
| These routes are loaded by the RouteServiceProvider within a group
| which is assigned the "api" middleware group.
|
*/

// CSRF cookie route for Sanctum
Route::get('/sanctum/csrf-cookie', function () {
    return response()->json(['message' => 'CSRF cookie set']);
});

// Authenticated user route
Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return response()->json($request->user());
});

Route::get('/user', function (Request $request) {
    return response()->json([
        'id' => 1,
        'name' => 'Test User',
        'email' => 'test@example.com'
    ]);
});

// 新規登録
Route::post('/register', [RegisteredUserController::class, 'store']);

// ログイン
Route::post('/login', [AuthenticatedSessionController::class, 'store']);

// ログアウト
Route::post('/logout', [AuthenticatedSessionController::class, 'destroy']);

// パスワードリセット
Route::post('/forgot-password', [PasswordResetController::class, 'forgot']);
Route::post('/reset-password', [PasswordResetController::class, 'reset']);

Route::get('/users', function () {
    return response()->json(User::all());
});


Route::get('/test', function () {
    return response()->json(['message' => 'API works!']);
});


Route::middleware('auth:sanctum')->get('/user-test', function (Request $request) {
    // テスト用に現在のユーザーを返す
    return response()->json([
        'id' => $request->user()->id ?? null,
        'name' => $request->user()->name ?? 'ゲスト',
        'email' => $request->user()->email ?? 'guest@example.com',
    ]);
});
