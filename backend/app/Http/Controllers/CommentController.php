<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Comment;
use App\Models\Tour;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Auth;

class CommentController extends Controller
{
    // ツアーのコメント取得
    public function index($tourId)
    {
        $tour = Tour::findOrFail($tourId);
        $comments = $tour->comments()->with('user')->orderBy('created_at', 'asc')->get();
        return response()->json($comments);
    }

    // コメント投稿
    public function store(Request $request, $tourId)
    {
        $request->validate([
            'content' => 'required|string|max:500',
            'image' => 'nullable|image|max:2048',
        ]);

        $tour = Tour::findOrFail($tourId);
        $imageUrl = null;

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('public/comments');
            $imageUrl = Storage::url($path);
        }

        // 現在ログイン中のユーザーを取得
        $user = $request->user();

        if (!$user) {
            return response()->json(['message' => 'ユーザーが認証されていません'], 401);
        }

        $comment = $tour->comments()->create([
            'user_id' => $request->user()->id,
            'content' => $request->content,
            'image_url' => $imageUrl,
        ]);

        return response()->json($comment);
    }

    // コメント削除（本人または管理者）
    public function destroy($id)
    {
        $comment = Comment::findOrFail($id);
        $user = Auth::user();

        if ($comment->user_id !== $user->id && !$user->is_admin) {
            return response()->json(['message' => '権限がありません'], 403);
        }

        $comment->delete();
        return response()->json(['message' => 'コメントを削除しました']);
    }
}
