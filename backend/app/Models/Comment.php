<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\User;
use App\Models\Tour;

class Comment extends Model
{
    use HasFactory;

    protected $fillable = [
        'tour_id',
        'user_id',
        'content',
        'image_url',
    ];

    // コメントの作成者
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // コメント対象のツアー
    public function tour()
    {
        return $this->belongsTo(Tour::class);
    }
}
