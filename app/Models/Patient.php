<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Patient extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'historique_medic',
        'facteurs_declenchants',
    ];

    public function user()
{
    return $this->belongsTo(User::class, 'user_id', 'id');
}

    public function bracelets()
    {
        return $this->hasMany(Bracelet::class);
    }

     public function professionnels()
    {
        return $this->belongsToMany(Professionnel::class, 'pro_patients')
                    ->withTimestamps();
    }

    public function medias()
{
    return $this->belongsToMany(Media::class, 'media_patient')
        ->withTimestamps();
}

public function rendezVous()
{
    return $this->hasMany(RendezVousMedical::class);
}

public function traitements()
{
    return $this->hasMany(Traitement::class);
}

    
}