<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasFactory, Notifiable, HasApiTokens;

    protected $fillable = [
        'name',
        'email',
        'password',
        'nickname',
        'user_id',
        'icon_url',
        'banner_url',
        'bio',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
    ];

    // SNSリンクリレーション
    public function snsLinks()
    {
        return $this->hasMany(UserSNSLink::class);
    }

    // フォロワー・フォロー関係
    public function followers()
    {
        return $this->hasMany(Follow::class, 'following_id')->with('user');
    }

    public function followings()
    {
        return $this->hasMany(Follow::class, 'follower_id')->with('user');
    }
}
