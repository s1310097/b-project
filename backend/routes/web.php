<?php

use Illuminate\Support\Facades\Route;
use App\Models\User;
use Illuminate\Http\Request;
use App\Http\Controllers\Auth\RegisteredUserController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\PasswordResetLinkController;


Route::get('/', function () {
    return view('welcome'); // React を読み込む入口
});

Route::get('/api/test', function () {
    return response()->json(['message' => 'API works!']);
});

// --- 認証ユーザー情報 ---
Route::middleware('auth:sanctum')->get('/api/user', function (Request $request) {
    return response()->json($request->user());
});

// --- ユーザー一覧 ---
Route::get('/api/users', function () {
    return response()->json(User::all());
});

// --- 新規登録 ---
Route::post('/api/register', [RegisteredUserController::class, 'store']);

// --- ログイン ---
Route::post('/api/login', [AuthenticatedSessionController::class, 'store']);

// --- ログアウト ---
Route::post('/api/logout', [AuthenticatedSessionController::class, 'destroy']);

// --- パスワードリセット ---
Route::post('/api/forgot-password', [PasswordResetLinkController::class, 'forgot']);
Route::post('/api/reset-password', [PasswordResetLInkController::class, 'reset']);

// --- テスト用 認証付き ---
Route::middleware('auth:sanctum')->get('/api/user-test', function (Request $request) {
    return response()->json([
        'id' => $request->user()->id ?? null,
        'name' => $request->user()->name ?? 'ゲスト',
        'email' => $request->user()->email ?? 'guest@example.com',
    ]);
});

// --- CSRF Cookie for Sanctum ---
Route::get('/api/sanctum/csrf-cookie', function () {
    return response()->json(['message' => 'CSRF cookie set']);
});



require __DIR__.'/auth.php';
