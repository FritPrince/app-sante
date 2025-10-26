<?php

namespace App\Http\Controllers;

use App\Models\Traitement;
use App\Models\Patient;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TraitementController extends Controller
{
    public function index()
    {
        $traitements = Traitement::with('patient.user')
            ->orderBy('date_deb', 'desc')
            ->paginate(10);

        return Inertia::render('Traitements/Index', [
            'traitements' => $traitements,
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

        return Inertia::render('Traitements/Create', [
            'patients' => $patients,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'medoc' => 'required|string|max:255',
            'posologie' => 'required|string|max:255',
            'date_deb' => 'required|date',
            'date_fin' => 'required|date|after_or_equal:date_deb',
        ]);

        Traitement::create($validated);

        return redirect()->route('traitements.index')
            ->with('success', 'Traitement créé avec succès');
    }

    public function show(Traitement $traitement)
    {
        $traitement->load('patient.user');

        return Inertia::render('Traitements/Show', [
            'traitement' => $traitement,
        ]);
    }

    public function edit(Traitement $traitement)
    {
        $traitement->load('patient.user');
        $patients = Patient::with('user')->get()->map(function ($patient) {
            return [
                'id' => $patient->id,
                'name' => $patient->user->name
            ];
        });

        return Inertia::render('Traitements/Edit', [
            'traitement' => $traitement,
            'patients' => $patients,
        ]);
    }

    public function update(Request $request, Traitement $traitement)
    {
        $validated = $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'medoc' => 'required|string|max:255',
            'posologie' => 'required|string|max:255',
            'date_deb' => 'required|date',
            'date_fin' => 'required|date|after_or_equal:date_deb',
        ]);

        $traitement->update($validated);

        return redirect()->route('traitements.index')
            ->with('success', 'Traitement mis à jour avec succès');
    }

    public function destroy(Traitement $traitement)
    {
        $traitement->delete();

        return redirect()->route('traitements.index')
            ->with('success', 'Traitement supprimé avec succès');
    }
}