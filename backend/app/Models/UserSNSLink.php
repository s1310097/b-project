<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class UserSNSLink extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'sns_url',
        'platform', // optional
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
