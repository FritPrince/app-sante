<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Traitement extends Model
{
    use HasFactory;

    protected $primaryKey = 'id';

    protected $fillable = [
        'patient_id',
        'medoc',
        'posologie',
        'date_deb',
        'date_fin',
    ];

    protected $casts = [
        'date_deb' => 'date',
        'date_fin' => 'date',
    ];

    public function patient()
    {
        return $this->belongsTo(Patient::class, 'patient_id');
    }
}