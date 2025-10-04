<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Video extends Model
{
    protected $fillable = [
        'title',
        'description',
        'url',       // misal untuk URL YouTube atau video
        'file',      // misal untuk file MP4
        'status',
        'created_at',
        'updated_at'
    ];
}
