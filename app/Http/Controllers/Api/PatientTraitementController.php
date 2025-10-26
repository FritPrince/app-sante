<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Traitement;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class PatientTraitementController extends Controller
{
    /**
     * Get all treatments for the authenticated patient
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
        $active = $request->query('active');
        
        $query = $user->patient->traitements()
            ->orderBy('date_deb', 'desc');

        // Filtre pour les traitements actifs
        if ($active) {
            $today = Carbon::today()->toDateString();
            $query->where('date_deb', '<=', $today)
                  ->where('date_fin', '>=', $today);
        }

        $traitements = $query->get()
            ->map(function ($traitement) {
                return $this->formatTraitement($traitement);
            });

        return response()->json([
            'success' => true,
            'count' => $traitements->count(),
            'data' => $traitements,
            'today_medications' => $this->getTodayMedications($user->patient)
        ]);
    }

    /**
     * Get details of a specific treatment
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

        $traitement = $user->patient->traitements()
            ->where('id', $id)
            ->first();

        if (!$traitement) {
            return response()->json([
                'success' => false,
                'message' => 'Traitement non trouvé ou non associé à ce patient'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $this->formatTraitement($traitement),
            'next_alert' => $this->getNextAlert($traitement)
        ]);
    }

    /**
     * Format treatment data consistently
     */
    protected function formatTraitement(Traitement $traitement)
    {
        $today = Carbon::today();
        $isActive = $today->between(
            Carbon::parse($traitement->date_deb),
            Carbon::parse($traitement->date_fin)
        );

        return [
            'id' => $traitement->id,
            'medicament' => $traitement->medoc,
            'posologie' => $traitement->posologie,
            'date_debut' => $traitement->date_deb,
            'date_fin' => $traitement->date_fin,
            'is_active' => $isActive,
            'jours_restants' => $isActive 
                ? Carbon::parse($traitement->date_fin)->diffInDays($today)
                : 0,
            'created_at' => $traitement->created_at->toDateTimeString()
        ];
    }

    /**
     * Get medications to take today
     */
    protected function getTodayMedications($patient)
    {
        $today = Carbon::today()->toDateString();
        
        return $patient->traitements()
            ->where('date_deb', '<=', $today)
            ->where('date_fin', '>=', $today)
            ->get()
            ->map(function ($traitement) {
                return [
                    'medicament' => $traitement->medoc,
                    'posologie' => $traitement->posologie,
                    'heure_rappel' => $this->suggestReminderTime()
                ];
            });
    }

    /**
     * Get next alert for a treatment
     */
    protected function getNextAlert(Traitement $traitement)
    {
        $today = Carbon::today();
        
        if (!$today->between(
            Carbon::parse($traitement->date_deb),
            Carbon::parse($traitement->date_fin)
        )) {
            return null;
        }

        return [
            'heure' => $this->suggestReminderTime(),
            'medicament' => $traitement->medoc,
            'posologie' => $traitement->posologie
        ];
    }

    /**
     * Suggest reminder time (could be enhanced with user preferences)
     */
    protected function suggestReminderTime()
    {
        // Par défaut, suggère 3 rappels dans la journée
        // À améliorer avec les préférences utilisateur
        return [
            '08:00',
            '12:00', 
            '19:00'
        ];
    }
}