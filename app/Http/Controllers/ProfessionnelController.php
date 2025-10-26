<?php

namespace App\Http\Controllers;

use App\Models\Professionnel;
use App\Models\Hopital;
use App\Models\Patient;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;

class ProfessionnelController extends Controller
{
    public function index()
    {
        $professionnels = Professionnel::with(['user', 'hopital'])
            ->latest()
            ->paginate(10);

        return Inertia::render('Professionnels/Index', [
            'professionnels' => $professionnels,
            'hopitals' => Hopital::all()
        ]);
    }

    public function create()
    {
        return Inertia::render('Professionnels/Create', [
            'hopitals' => Hopital::all()
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            // Données utilisateur
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'adresse' => 'nullable|string',
            'dateNaissance' => 'nullable|date',
            'sexe' => 'nullable|in:M,F,Autre',
            
            // Données professionnel
            'hopital_id' => 'required|exists:hopitals,id',
            'specialite' => 'required|string|max:255',
            'disponible' => 'boolean'
        ]);

        // Création de l'utilisateur avec rôle professionnel
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'adresse' => $request->adresse,
            'dateNaissance' => $request->dateNaissance,
            'sexe' => $request->sexe,
            'role' => 'professionnel' // Attribution du rôle
        ]);

        // Création du professionnel lié
        Professionnel::create([
            'user_id' => $user->id,
            'hopital_id' => $request->hopital_id,
            'specialite' => $request->specialite,
            'disponible' => $request->disponible ?? true
        ]);

        return redirect()->route('professionnels.index')
            ->with('success', 'Professionnel créé avec succès.');
    }

    public function show(Professionnel $professionnel)
    {
        return Inertia::render('Professionnels/Show', [
            'professionnel' => $professionnel->load(['user', 'hopital'])
        ]);
    }

    public function edit(Professionnel $professionnel)
{
    $professionnel->load(['user' => function($query) {
        $query->withDefault([
            'name' => 'Utilisateur inconnu',
            'email' => '',
            'adresse' => null,
            'dateNaissance' => null,
            'sexe' => null
        ]);
    }]);
    
    return Inertia::render('Professionnels/Edit', [
        'professionnel' => $professionnel,
        'hopitals' => Hopital::all()
    ]);
}

    public function update(Request $request, Professionnel $professionnel)
    {
        $request->validate([
            // Données utilisateur
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,'.$professionnel->user_id,
            'adresse' => 'nullable|string',
            'dateNaissance' => 'nullable|date',
            'sexe' => 'nullable|in:M,F,Autre',
            
            // Données professionnel
            'hopital_id' => 'required|exists:hopitals,id',
            'specialite' => 'required|string|max:255',
            'disponible' => 'boolean'
        ]);

        // Mise à jour de l'utilisateur
        $professionnel->user->update([
            'name' => $request->name,
            'email' => $request->email,
            'adresse' => $request->adresse,
            'dateNaissance' => $request->dateNaissance,
            'sexe' => $request->sexe
        ]);

        // Mise à jour du professionnel
        $professionnel->update([
            'hopital_id' => $request->hopital_id,
            'specialite' => $request->specialite,
            'disponible' => $request->disponible
        ]);

        return redirect()->route('professionnels.index')
            ->with('success', 'Professionnel mis à jour avec succès.');
    }

    public function destroy(Professionnel $professionnel)
    {
        // Suppression de l'utilisateur associé
        $professionnel->user->delete();
        
        // La suppression en cascade s'occupe du professionnel
        return redirect()->route('professionnels.index')
            ->with('success', 'Professionnel supprimé avec succès.');
    }

    // Dans ProfessionnelController.php

public function patients(Professionnel $professionnel)
{
    $professionnel->load(['user', 'patients.user']); // Charge user et patients avec leurs users
    
    // Patients déjà associés
    $associatedPatientIds = $professionnel->patients->pluck('id');
    
    // Patients non associés (avec eager loading de la relation user)
    $allPatients = Patient::with(['user' => function($query) {
        $query->withDefault([
            'name' => 'Patient inconnu',
            'id' => 0
        ]);
    }])
    ->whereNotIn('id', $associatedPatientIds)
    ->get();

    return Inertia::render('Professionnels/Patients', [
        'professionnel' => $professionnel,
        'patients' => $professionnel->patients()->with('user')->paginate(10),
        'allPatients' => $allPatients
    ]);
}

public function attachPatient(Request $request, Professionnel $professionnel)
{
    $request->validate([
        'patient_id' => 'required|exists:patients,id'
    ]);

    // Charge le patient avec sa relation user avant l'association
    $patient = Patient::with(['user' => function($query) {
        $query->withDefault([
            'name' => 'Patient inconnu',
            'id' => 0
        ]);
    }])->findOrFail($request->patient_id);

    $professionnel->patients()->syncWithoutDetaching([$patient->id]);

    return redirect()
           ->route('professionnels.patients', $professionnel->id)
           ->with('success', 'Patient associé avec succès.');
}

public function detachPatient(Professionnel $professionnel, Patient $patient)
{
    $professionnel->patients()->detach($patient->id);

    return back()->with('success', 'Patient dissocié avec succès.');
}
}