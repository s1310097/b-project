<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Routing\Controller as BaseController;

class UserProfileController extends BaseController
{
    public function save(Request $request, $id)
    {
        $user = User::find($id);

        // 自分以外のプロフィール編集不可
        if (!$user || $user->id !== $request->user()->id) {
            return response()->json(['message' => 'User not found or unauthorized'], 403);
        }

        $request->validate([
            'nickname' => 'nullable|string|max:50',
            'bio' => 'nullable|string|max:200',
            'icon' => 'nullable|image|max:2048',
            'banner' => 'nullable|image|max:4096',
            'snsLinks' => 'nullable|string',
        ]);

        $user->nickname = $request->input('nickname');
        $user->bio = $request->input('bio');

        if ($request->hasFile('icon')) {
            $user->icon_url = $request->file('icon')->store('icons', 'public');
        }

        if ($request->hasFile('banner')) {
            $user->banner_url = $request->file('banner')->store('banners', 'public');
        }

        if ($request->filled('snsLinks')) {
            $snsLinks = json_decode($request->input('snsLinks'), true);
            // $user->snsLinks()->sync($snsLinks); // 必要に応じて
        }

        $user->save();

        return response()->json($user);
    }

    public function show($id)
    {
        $user = User::with('snsLinks')->find($id);

        if (!$user) {
            return response()->json(['message' => 'User not found'], 404);
        }

        $user->followers_count = $user->followers()->count();
        $user->followings_count = $user->followings()->count();

        return response()->json($user);
    }

    public function followStats($id)
    {
        $user = User::findOrFail($id);

        return response()->json([
            'follower_count' => $user->followers()->count(),
            'following_count' => $user->followings()->count(),
        ]);
    }

    public function followers($id)
    {
        $user = User::findOrFail($id);

        $followers = $user->followers()->with('user')->get()->map(function ($f) {
            return [
                'id' => $f->user->id,
                'nickname' => $f->user->nickname,
                'user_id' => $f->user->user_id,
                'icon_url' => $f->user->icon_url,
            ];
        });

        return response()->json($followers);
    }

    public function followings($id)
    {
        $user = User::findOrFail($id);

        $followings = $user->followings()->with('user')->get()->map(function ($f) {
            return [
                'id' => $f->user->id,
                'nickname' => $f->user->nickname,
                'user_id' => $f->user->user_id,
                'icon_url' => $f->user->icon_url,
            ];
        });

        return response()->json($followings);
    }
}
