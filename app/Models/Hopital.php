<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Hopital extends Model
{
    use HasFactory;

    protected $primaryKey = 'id';

     protected $fillable = [
        'nom',
        'adresse',
        'tel',
        'email',
        'image'
    ];

    public function professionnels()
    {
        return $this->hasMany(Professionnel::class, 'hopital_id');
    }

    public function getImageUrlAttribute()
    {
        return $this->image ? Storage::url($this->image) : null;
    }
}