<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Professionnel extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'hopital_id',
        'specialite',
        'disponible'
    ];

    public function user()
{
    return $this->belongsTo(User::class)->withDefault([
        'name' => 'Utilisateur inconnu'
    ]);
}

    public function hopital(): BelongsTo
    {
        return $this->belongsTo(Hopital::class);
    }

     public function patients()
    {
        return $this->belongsToMany(Patient::class, 'pro_patients')
                    ->withTimestamps();
    }
}