<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Tour;
use Illuminate\Support\Facades\Storage;

class TourController extends Controller
{
    // ユーザーの作成したツアーを取得
    public function userTours($userId)
    {
        $tours = Tour::where('user_id', $userId)
            ->orderBy('created_at', 'desc')
            ->get(['id', 'title', 'description', 'image_url', 'points', 'spots_count', 'created_at']);

        return response()->json($tours);
    }

    // 新しいツアーを作成
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:100',
            'description' => 'nullable|string',
            'image' => 'nullable|image|max:2048',
            'points' => 'nullable|integer|min:0',
            'spots_count' => 'nullable|integer|min:0',
        ]);

        $imageUrl = null;
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('public/tours');
            $imageUrl = Storage::url($path);
        }

        $tour = Tour::create([
            'user_id' => $request->user()->id,
            'title' => $request->input('title'),
            'description' => $request->input('description'),
            'image_url' => $imageUrl,
            'points' => $request->input('points', 0),
            'spots_count' => $request->input('spots_count', 0),
        ]);

        return response()->json($tour, 201);
    }

    // 特定ツアーの取得
    public function show($id)
    {
        $tour = Tour::with(['user', 'comments.user'])->findOrFail($id);
        return response()->json($tour);
    }

    // いいね機能
    public function like($id, Request $request)
    {
        $tour = Tour::findOrFail($id);
        $tour->likes()->toggle($request->user()->id); // いいね/解除
        return response()->json(['likes_count' => $tour->likes()->count()]);
    }

    // ツアーに画像追加
    public function addImage($id, Request $request)
    {
        $request->validate(['image' => 'required|image|max:2048']);
        $tour = Tour::findOrFail($id);
        $path = $request->file('image')->store('public/tour_images');
        $tour->images()->create(['image_url' => Storage::url($path)]);

        return response()->json(['message' => '画像を追加しました']);
    }

    // ツアークリア・ポイント獲得
    public function completeTour($id, Request $request)
    {
        $tour = Tour::findOrFail($id);
        $user = $request->user();

        if (!$tour->completions()->where('user_id', $user->id)->exists()) {
            $tour->completions()->create(['user_id' => $user->id]);
            $user->increment('points', $tour->points);
        }

        return response()->json(['points' => $user->points]);
    }
}
