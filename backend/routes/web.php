<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;
use App\Http\Controllers\Auth\RegisteredUserController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\PasswordResetLinkController;
use App\Http\Controllers\UserProfileController;
use App\Http\Controllers\TourController;
use App\Http\Controllers\CommentController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
| React + Sanctum 連携のための web ルート定義。
| - Sanctum Cookie を扱うため必ず web ミドルウェアを使う
| - CSRF cookie は /sanctum/csrf-cookie で設定
| - auth:sanctum を使うルートは Cookie 認証を前提に動作
|--------------------------------------------------------------------------
*/

// --- ✅ React エントリーポイント ---
Route::get('/', function () {
    return view('welcome');
});

// --- ✅ CSRF Cookie 取得（React 側で最初に呼ぶ）---
Route::get('/sanctum/csrf-cookie', function () {
    return response()->json(['message' => 'CSRF cookie set']);
})->middleware('web'); // ← webミドルウェアを必ず付与

// --- ✅ 認証ユーザー情報 ---
Route::middleware(['web', 'auth:sanctum'])->get('/api/user', function (Request $request) {
    return response()->json($request->user());
});

// --- ✅ 新規登録・ログイン・ログアウト ---
Route::middleware('web')->group(function () {
    Route::post('/api/register', [RegisteredUserController::class, 'store']);
    Route::post('/api/login', [AuthenticatedSessionController::class, 'store']);
    Route::post('/api/logout', [AuthenticatedSessionController::class, 'destroy']);
});

// --- ✅ パスワードリセット ---
Route::middleware('web')->group(function () {
    Route::post('/api/forgot-password', [PasswordResetLinkController::class, 'forgot']);
    Route::post('/api/reset-password', [PasswordResetLinkController::class, 'reset']);
});

// --- ✅ プロフィール関連 ---
Route::middleware(['web', 'auth:sanctum'])->group(function () {
    Route::get('/users/{id}/profile', [UserProfileController::class, 'show']);
    Route::post('/users/{id}/profile', [UserProfileController::class, 'save']);
    Route::get('/users/{id}/follow-stats', [UserProfileController::class, 'followStats']);
    Route::get('/users/{id}/followers', [UserProfileController::class, 'followers']);
    Route::get('/users/{id}/followings', [UserProfileController::class, 'followings']);
});

// --- ✅ ツアー関連 ---
Route::middleware(['web', 'auth:sanctum'])->group(function () {
    Route::get('/users/{userId}/tours', [TourController::class, 'userTours']);
    Route::post('/tours', [TourController::class, 'store']);
    Route::get('/tours/{id}', [TourController::class, 'show']);
    Route::post('/tours/{id}/like', [TourController::class, 'like']);
    Route::post('/tours/{id}/images', [TourController::class, 'addImage']);
    Route::post('/tours/{id}/complete', [TourController::class, 'completeTour']);
});

// --- ✅ コメント関連 ---
Route::middleware(['web', 'auth:sanctum'])->group(function () {
    Route::get('/tours/{tourId}/comments', [CommentController::class, 'index']);
    Route::post('/tours/{tourId}/comments', [CommentController::class, 'store']);
    Route::delete('/comments/{id}', [CommentController::class, 'destroy']);
});

// --- ✅ 認証関連ファイル読み込み ---
require __DIR__.'/auth.php';
