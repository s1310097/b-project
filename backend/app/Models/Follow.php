<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\User;

class Follow extends Model
{
    use HasFactory;

    protected $fillable = [
        'follower_id',  // フォローする人
        'following_id'  // フォローされる人
    ];

    // フォローしているユーザー
    public function user()
    {
        return $this->belongsTo(User::class, 'follower_id');
    }

    // フォローされているユーザー
    public function following()
    {
        return $this->belongsTo(User::class, 'following_id');
    }
}
