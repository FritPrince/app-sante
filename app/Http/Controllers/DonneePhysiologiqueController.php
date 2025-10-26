<?php

namespace App\Http\Controllers;

use App\Models\DonneePhysiologique;
use App\Models\Patient;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DonneePhysiologiqueController extends Controller
{
    public function index()
    {
        $donnees = DonneePhysiologique::with('patient.user')
            ->orderBy('timestamp', 'desc')
            ->paginate(10);

        return Inertia::render('DonneesPhysiologiques/Index', [
            'donnees' => $donnees,
        ]);
    }

    public function create()
    {
        $patients = Patient::with('user')->get()->map(function ($patient) {
            return [
                'id' => $patient->id,
                'name' => $patient->user->name
            ];
        });

        return Inertia::render('DonneesPhysiologiques/Create', [
            'patients' => $patients,
            'default_timestamp' => now()->format('Y-m-d\TH:i')
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'timestamp' => 'required|date',
            'frequence_cardiaque' => 'required|integer|min:30|max:200',
            'saturation_oxygene' => 'required|integer|min:70|max:100',
            'activite_physique' => 'required|integer|min:0|max:100',
            'qualite_air' => 'required|integer|min:0|max:100',
            'temperature' => 'required|numeric|min:30|max:45'
        ]);

        DonneePhysiologique::create($validated);

        return redirect()->route('donnees-physiologiques.index')
            ->with('success', 'Donnée physiologique enregistrée avec succès');
    }

    public function show(DonneePhysiologique $donneesPhysiologique)
    {
        $donneesPhysiologique->load('patient.user');

        return Inertia::render('DonneesPhysiologiques/Show', [
            'donnee' => $donneesPhysiologique
        ]);
    }

    public function edit(DonneePhysiologique $donneesPhysiologique)
    {
        $donneesPhysiologique->load('patient.user');
        $patients = Patient::with('user')->get()->map(function ($patient) {
            return [
                'id' => $patient->id,
                'name' => $patient->user->name
            ];
        });

        return Inertia::render('DonneesPhysiologiques/Edit', [
            'donnee' => $donneesPhysiologique,
            'patients' => $patients
        ]);
    }

    public function update(Request $request, DonneePhysiologique $donneesPhysiologique)
    {
        $validated = $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'timestamp' => 'required|date',
            'frequence_cardiaque' => 'required|integer|min:30|max:200',
            'saturation_oxygene' => 'required|integer|min:70|max:100',
            'activite_physique' => 'required|integer|min:0|max:100',
            'qualite_air' => 'required|integer|min:0|max:100',
            'temperature' => 'required|numeric|min:30|max:45'
        ]);

        $donneesPhysiologique->update($validated);

        return redirect()->route('donnees-physiologiques.index')
            ->with('success', 'Donnée physiologique mise à jour avec succès');
    }

    public function destroy(DonneePhysiologique $donneesPhysiologique)
    {
        $donneesPhysiologique->delete();

        return redirect()->route('donnees-physiologiques.index')
            ->with('success', 'Donnée physiologique supprimée avec succès');
    }
}