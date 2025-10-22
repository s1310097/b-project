<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome'); // React を読み込む入口
});



require __DIR__.'/auth.php';
