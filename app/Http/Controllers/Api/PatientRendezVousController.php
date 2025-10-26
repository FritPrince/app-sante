<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\RendezVousMedical;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Carbon\Carbon;

class PatientRendezVousController extends Controller
{
    /**
     * Get all medical appointments for the authenticated patient
     */
    public function index(Request $request)
    {
        $user = Auth::user();
        
        if (!$user->patient) {
            return response()->json([
                'success' => false,
                'message' => 'Accès non autorisé - Vous devez être un patient'
            ], 403);
        }

        // Filtres possibles
        $statut = $request->query('statut');
        $dateFrom = $request->query('date_from');
        $dateTo = $request->query('date_to');
        
        $query = $user->patient->rendezVous()
            ->with(['professionnel.user', 'professionnel.hopital'])
            ->orderBy('date_heure', 'asc');

        // Application des filtres
        if ($statut) {
            $query->where('statut', $statut);
        }

        if ($dateFrom) {
            $query->where('date_heure', '>=', Carbon::parse($dateFrom));
        }

        if ($dateTo) {
            $query->where('date_heure', '<=', Carbon::parse($dateTo));
        }

        $rendezVous = $query->get()
            ->map(function ($rdv) {
                return $this->formatRendezVous($rdv);
            });

        return response()->json([
            'success' => true,
            'count' => $rendezVous->count(),
            'data' => $rendezVous
        ]);
    }

    /**
     * Get details of a specific appointment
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

        $rendezVous = $user->patient->rendezVous()
            ->with(['professionnel.user', 'professionnel.hopital'])
            ->where('id', $id)
            ->first();

        if (!$rendezVous) {
            return response()->json([
                'success' => false,
                'message' => 'Rendez-vous non trouvé ou non associé à ce patient'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $this->formatRendezVous($rendezVous)
        ]);
    }

    /**
     * Format appointment data consistently
     */
    protected function formatRendezVous(RendezVousMedical $rendezVous)
    {
        return [
            'id' => $rendezVous->id,
            'date_heure' => $rendezVous->date_heure->toDateTimeString(),
            'statut' => $rendezVous->statut,
            'created_at' => $rendezVous->created_at->toDateTimeString(),
            'professionnel' => [
                'id' => $rendezVous->professionnel->id,
                'nom' => $rendezVous->professionnel->user->name,
                'specialite' => $rendezVous->professionnel->specialite,
                'hopital' => [
                    'id' => $rendezVous->professionnel->hopital->id ?? null,
                    'nom' => $rendezVous->professionnel->hopital->nom ?? null,
                    'adresse' => $rendezVous->professionnel->hopital->adresse ?? null
                ]
            ]
        ];
    }
}