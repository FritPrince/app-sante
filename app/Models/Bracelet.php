<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Bracelet extends Model
{
    use HasFactory;

    protected $primaryKey = 'id';

    protected $fillable = [
        'patient_id',
        'modele',
        'date_activation',
        'date_expir',
    ];

    protected $casts = [
        'date_activation' => 'date',
        'date_expir' => 'date',
    ];

    public function patient()
    {
        return $this->belongsTo(Patient::class);
    }
}