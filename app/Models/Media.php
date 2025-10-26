<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Media extends Model
{
    use HasFactory;

    protected $fillable = [
        'titre',
        'type_media',
        'chemin_fichier',
        'extension',
        'taille',
        'description',
        'date_pub'
    ];

    protected $casts = [
        'date_pub' => 'datetime',
        'taille' => 'integer'
    ];

    public function patients(): BelongsToMany
    {
        return $this->belongsToMany(Patient::class, 'media_patient')
            ->withTimestamps();
    }

    public function getTypeMediaLabelAttribute(): string
    {
        return [
            'image' => 'Image',
            'video' => 'Vidéo',
            'document' => 'Document',
            'audio' => 'Audio'
        ][$this->type_media] ?? $this->type_media;
    }

    public function getUrlAttribute(): string
    {
        return asset('storage/' . $this->chemin_fichier);
    }
}