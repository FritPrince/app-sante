<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Media;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class PatientMediaController extends Controller
{
    /**
     * Get all medias associated with the authenticated patient
     */
    public function index()
{
    $user = Auth::user();
    
    if (!$user->patient) {
        return response()->json([
            'message' => 'Accès non autorisé - Vous devez être un patient'
        ], 403);
    }

    $medias = $user->patient->medias()
        ->latest()
        ->get()
        ->map(function ($media) {
            return [
                'id' => $media->id,
                'titre' => $media->titre,
                'type' => $media->type_media,
                'url' => asset('storage/' . $media->chemin_fichier),
                'extension' => $media->extension,
                'taille' => $media->taille,
                'description' => $media->description,
                'date_publication' => $media->date_pub,
                'created_at' => $media->created_at,
            ];
        });

    return response()->json([
        'data' => $medias
    ]);
}

    /**
     * Get a specific media if associated with the patient
     */
    public function show($id)
    {
        $user = Auth::user();
        
        if (!$user->patient) {
            return response()->json([
                'message' => 'Accès non autorisé - Vous devez être un patient'
            ], 403);
        }

        $media = $user->patient->medias()
            ->where('media.id', $id)
            ->first();

        if (!$media) {
            return response()->json([
                'message' => 'Média non trouvé ou non associé à ce patient'
            ], 404);
        }

        return response()->json([
            'data' => [
                'id' => $media->id,
                'titre' => $media->titre,
                'type' => $media->type_media,
                'url' => asset('storage/' . $media->chemin_fichier),
                'extension' => $media->extension,
                'taille' => $media->taille,
                'description' => $media->description,
                'date_publication' => $media->date_pub,
                'created_at' => $media->created_at,
            ]
        ]);
    }
}