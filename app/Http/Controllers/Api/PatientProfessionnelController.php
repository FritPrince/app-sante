<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Professionnel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class PatientProfessionnelController extends Controller
{
    /**
     * Get all professionnels associated with the authenticated patient
     */
    public function index()
    {
        $user = Auth::user();
        
        if (!$user->patient) {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé - Vous devez être un patient'
            ], 403);
        }

        $professionnels = $user->patient->professionnels()
            ->with(['user', 'hopital'])
            ->latest()
            ->get()
            ->map(function ($professionnel) {
                return [
                    'id' => $professionnel->id,
                    'nom' => $professionnel->user->name,
                    'email' => $professionnel->user->email,
                    'specialite' => $professionnel->specialite,
                    'hopital' => $professionnel->hopital->nom ?? null,
                    'disponible' => $professionnel->disponible,
                    'date_association' => $professionnel->pivot->created_at->toDateTimeString()
                ];
            });

        return response()->json([
            'success' => true,
            'count' => $professionnels->count(),
            'data' => $professionnels
        ]);
    }

    /**
     * Get details of a specific professional if associated with the patient
     */
    public function show($id)
    {
        $user = Auth::user();
        
        if (!$user->patient) {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé - Vous devez être un patient'
            ], 403);
        }

        $professionnel = $user->patient->professionnels()
            ->with(['user', 'hopital'])
            ->where('professionnels.id', $id)
            ->first();

        if (!$professionnel) {
            return response()->json([
                'success' => false,
                'message' => 'Professionnel non trouvé ou non associé à ce patient'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => [
                'id' => $professionnel->id,
                'nom' => $professionnel->user->name,
                'email' => $professionnel->user->email,
                'specialite' => $professionnel->specialite,
                'hopital' => [
                    'id' => $professionnel->hopital->id,
                    'nom' => $professionnel->hopital->nom,
                    'adresse' => $professionnel->hopital->adresse
                ],
                'disponible' => $professionnel->disponible,
                'date_association' => $professionnel->pivot->created_at->toDateTimeString()
            ]
        ]);
    }
}