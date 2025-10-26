<?php

namespace App\Http\Controllers;

use App\Models\RendezVousMedical;
use App\Models\Patient;
use App\Models\Professionnel;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RendezVousMedicalController extends Controller
{
    public function index()
    {
        $rendezVous = RendezVousMedical::with(['patient.user', 'professionnel.user'])
            ->latest()
            ->paginate(10);

        return Inertia::render('RendezVous/Index', [
            'rendezVous' => $rendezVous,
            'patients' => Patient::with('user')->get(),
            'professionnels' => Professionnel::with('user')->get()
        ]);
    }

    public function create()
    {
        return Inertia::render('RendezVous/Create', [
            'patients' => Patient::with('user')->get(),
            'professionnels' => Professionnel::with('user')->get()
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'professionnel_id' => 'required|exists:professionnels,id',
            'date_heure' => 'required|date|after:now',
            'statut' => 'sometimes|in:en_attente,confirme,annule'
        ]);

        RendezVousMedical::create($request->all());

        return redirect()->route('rendez-vous.index')
            ->with('success', 'Rendez-vous créé avec succès.');
    }

    public function show(RendezVousMedical $rendezVousMedical)
    {
        return Inertia::render('RendezVous/Show', [
            'rendezVous' => $rendezVousMedical->load(['patient.user', 'professionnel.user'])
        ]);
    }

    public function edit(RendezVousMedical $rendezVousMedical)
    {
        return Inertia::render('RendezVous/Edit', [
            'rendezVous' => $rendezVousMedical,
            'patients' => Patient::with('user')->get(),
            'professionnels' => Professionnel::with('user')->get()
        ]);
    }

    public function update(Request $request, RendezVousMedical $rendezVousMedical)
    {
        $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'professionnel_id' => 'required|exists:professionnels,id',
            'date_heure' => 'required|date|after:now',
            'statut' => 'required|in:en_attente,confirme,annule'
        ]);

        $rendezVousMedical->update($request->all());

        return redirect()->route('rendez-vous.index')
            ->with('success', 'Rendez-vous mis à jour avec succès.');
    }

    public function destroy(RendezVousMedical $rendezVousMedical)
    {
        $rendezVousMedical->delete();

        return redirect()->route('rendez-vous.index')
            ->with('success', 'Rendez-vous supprimé avec succès.');
    }
}