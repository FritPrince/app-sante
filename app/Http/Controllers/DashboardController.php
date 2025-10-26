<?php

namespace App\Http\Controllers;

use App\Models\Patient;
use App\Models\DonneePhysiologique;
use App\Models\RendezVousMedical;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $stats = [
            'patients' => Patient::count(),
            'rdv_today' => RendezVousMedical::whereDate('date_heure', today())->count(),
            'alertes_recentes' => DonneePhysiologique::where('frequence_cardiaque', '>', 120)
                ->orWhere('saturation_oxygene', '<', 90)
                ->count(),
            'evolution_patients' => $this->calculatePatientGrowth(),
        ];

        $criticalPatients = DonneePhysiologique::with(['patient.user'])
        ->where(function($query) {
            $query->where('frequence_cardiaque', '>', 120)
                  ->orWhere('saturation_oxygene', '<', 90);
        })
        ->orderByDesc('timestamp')
        ->take(5)
        ->get()
        ->map(function($item) {
            return [
                'id' => $item->id,
                'status' => 'critical',
                'condition' => 'Asthme', // Adaptez selon vos besoins
                'frequence_cardiaque' => $item->frequence_cardiaque,
                'saturation_oxygene' => $item->saturation_oxygene,
                'temperature' => $item->temperature,
                'patient' => [
                    'user' => [
                        'name' => $item->patient->user->name ?? 'Nom inconnu'
                    ]
                ]
            ];
        });

        $latestData = DonneePhysiologique::with('patient.user')
            ->latest()
            ->take(5)
            ->get();

        $upcomingAppointments = RendezVousMedical::with(['patient.user', 'professionnel.user'])
            ->where('date_heure', '>=', now())
            ->orderBy('date_heure')
            ->take(5)
            ->get();

        return Inertia::render('dashboard', [
            'stats' => $stats,
            'latestData' => $latestData,
            'upcomingAppointments' => $upcomingAppointments,
            'criticalPatients' => $criticalPatients
        ]);
    }

    protected function calculatePatientGrowth()
    {
        // Implémentez votre logique de calcul d'évolution
        return 5; // Valeur temporaire
    }
}