<?php

namespace App\Http\Controllers;

use App\Models\Bracelet;
use App\Models\Patient;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BraceletController extends Controller
{
    public function index()
    {
        $bracelets = Bracelet::with('patient.user')
            ->orderBy('date_activation', 'desc')
            ->paginate(10);

        return Inertia::render('Bracelets/Index', [
            'bracelets' => $bracelets,
        ]);
    }

    public function create()
    {
        $patients = Patient::with('user')->get()->map(function ($patient) {
            return [
                'id' => $patient->id,
                'name' => $patient->user->name,
            ];
        });

        return Inertia::render('Bracelets/Create', [
            'patients' => $patients,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'modele' => 'required|string|max:255',
            'date_activation' => 'required|date',
            'date_expir' => 'required|date|after:date_activation',
        ]);

        Bracelet::create($validated);

        return redirect()->route('bracelets.index')->with('success', 'Bracelet créé avec succès');
    }

    public function show(Bracelet $bracelet)
    {
        $bracelet->load('patient.user');

        return Inertia::render('Bracelets/Show', [
            'bracelet' => $bracelet,
        ]);
    }

    public function edit(Bracelet $bracelet)
    {
        $bracelet->load('patient.user');
        $patients = Patient::with('user')->get()->map(function ($patient) {
            return [
                'id' => $patient->id,
                'name' => $patient->user->name,
            ];
        });

        return Inertia::render('Bracelets/Edit', [
            'bracelet' => $bracelet,
            'patients' => $patients,
        ]);
    }

    public function update(Request $request, Bracelet $bracelet)
    {
        $validated = $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'modele' => 'required|string|max:255',
            'date_activation' => 'required|date',
            'date_expir' => 'required|date|after:date_activation',
        ]);

        $bracelet->update($validated);

        return redirect()->route('bracelets.index')->with('success', 'Bracelet mis à jour avec succès');
    }

    public function destroy(Bracelet $bracelet)
    {
        $bracelet->delete();
        return redirect()->route('bracelets.index')->with('success', 'Bracelet supprimé avec succès');
    }
}