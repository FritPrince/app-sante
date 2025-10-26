<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DonneePhysiologique extends Model
{
    use HasFactory;

    protected $table = 'donnees_physiologiques';

    protected $fillable = [
        'patient_id',
        'timestamp',
        'frequence_cardiaque',
        'saturation_oxygene',
        'activite_physique',
        'qualite_air',
        'temperature'
    ];

    protected $casts = [
        'timestamp' => 'datetime',
        'temperature' => 'decimal:2'
    ];

    public function patient()
    {
        return $this->belongsTo(Patient::class);
    }

    // Méthodes d'analyse
    public function estFrequenceCardiaqueNormale()
    {
        return $this->frequence_cardiaque >= 60 && $this->frequence_cardiaque <= 100;
    }

    public function estSaturationNormale()
    {
        return $this->saturation_oxygene >= 95;
    }
}