<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class RendezVousMedical extends Model
{
    use HasFactory;

    protected $fillable = [
        'patient_id',
        'professionnel_id',
        'date_heure',
        'statut'
    ];

    protected $casts = [
        'date_heure' => 'datetime'
    ];

    public function patient(): BelongsTo
    {
        return $this->belongsTo(Patient::class)->withDefault([
            'user' => ['name' => 'Patient inconnu']
        ]);
    }

    public function professionnel(): BelongsTo
    {
        return $this->belongsTo(Professionnel::class)->withDefault([
            'user' => ['name' => 'Professionnel inconnu']
        ]);
    }

    public function getStatutLabelAttribute(): string
    {
        return [
            'en_attente' => 'En attente',
            'confirme' => 'Confirmé',
            'annule' => 'Annulé'
        ][$this->statut] ?? $this->statut;
    }
}