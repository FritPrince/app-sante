<?php

namespace App\Http\Controllers;

use App\Models\Patient;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PatientController extends Controller
{
  public function index()
{
    $patients = Patient::with('user')->paginate(10);

    return Inertia::render('Patients/Index', [
        'patients' => $patients,
    ]);
}

    public function create()
    {
        return Inertia::render('Patients/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users',
            'password' => 'required|min:8',
            'adresse' => 'nullable|string',
            'dateNaissance' => 'nullable|date',
            'sexe' => 'nullable|in:M,F,Autre',
            'historique_medic' => 'nullable|string',
            'facteurs_declenchants' => 'nullable|string',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => bcrypt($validated['password']),
            'adresse' => $validated['adresse'],
            'dateNaissance' => $validated['dateNaissance'],
            'sexe' => $validated['sexe'],
            'role' => 'patient',
        ]);

        $user->patient()->create([
            'historique_medic' => $validated['historique_medic'],
            'facteurs_declenchants' => $validated['facteurs_declenchants'],
        ]);

        return redirect()->route('patients.index')->with('success', 'Patient créé avec succès');
    }

    public function show(Patient $patient)
    {
        $patient->load('user', 'bracelets');
        
        return Inertia::render('Patients/Show', [
            'patient' => $patient,
        ]);
    }

    public function edit(Patient $patient)
{
    $patient->load('user'); // Charge explicitement la relation user
    
    return Inertia::render('Patients/Edit', [
        'patient' => $patient,
    ]);
}

    public function update(Request $request, Patient $patient)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,'.$patient->user_id,
            'adresse' => 'nullable|string',
            'dateNaissance' => 'nullable|date',
            'sexe' => 'nullable|in:M,F,Autre',
            'historique_medic' => 'nullable|string',
            'facteurs_declenchants' => 'nullable|string',
        ]);

        $patient->user->update([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'adresse' => $validated['adresse'],
            'dateNaissance' => $validated['dateNaissance'],
            'sexe' => $validated['sexe'],
        ]);

        $patient->update([
            'historique_medic' => $validated['historique_medic'],
            'facteurs_declenchants' => $validated['facteurs_declenchants'],
        ]);

        return redirect()->route('patients.index')->with('success', 'Patient mis à jour avec succès');
    }

    public function destroy(Patient $patient)
    {
        $patient->user->delete();
        return redirect()->route('patients.index')->with('success', 'Patient supprimé avec succès');
    }

    
}