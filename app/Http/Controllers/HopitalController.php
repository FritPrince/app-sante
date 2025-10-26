<?php

namespace App\Http\Controllers;

use App\Models\Hopital;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;


class HopitalController extends Controller
{
    public function index()
    {
        $hopitals = Hopital::latest()->paginate(10);

        return Inertia::render('Hopitals/Index', [
            'hopitals' => $hopitals
        ]);
    }

    public function create()
    {
        return Inertia::render('Hopitals/Create');
    }

    public function store(Request $request)
{
    $request->validate([
        'nom' => 'required|string|max:255',
        'adresse' => 'required|string',
        'tel' => 'required|string|max:20',
        'email' => 'required|email|max:255',
        'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
    ]);

    $data = $request->except('image');

    if ($request->hasFile('image')) {
        $data['image'] = $request->file('image')->store('hopitals', 'public');
    }

    Hopital::create($data);

    return redirect()->route('hopitals.index')->with('success', 'Hôpital créé avec succès.');
}

public function update(Request $request, Hopital $hopital)
{
    $request->validate([
        'nom' => 'required|string|max:255',
        'adresse' => 'required|string',
        'tel' => 'required|string|max:20',
        'email' => 'required|email|max:255',
        'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
    ]);

    $data = $request->except('image');

    if ($request->hasFile('image')) {
        // Supprimer l'ancienne image si elle existe
        if ($hopital->image) {
            Storage::disk('public')->delete($hopital->image);
        }
        $data['image'] = $request->file('image')->store('hopitals', 'public');
    }

    $hopital->update($data);

    return redirect()->route('hopitals.index')->with('success', 'Hôpital mis à jour avec succès.');
}

public function destroy(Hopital $hopital)
{
    // Supprimer l'image associée
    if ($hopital->image) {
        Storage::disk('public')->delete($hopital->image);
    }

    $hopital->delete();

    return redirect()->route('hopitals.index')->with('success', 'Hôpital supprimé avec succès.');
}

    public function show(Hopital $hopital)
    {
        return Inertia::render('Hopitals/Show', [
            'hopital' => $hopital
        ]);
    }

    public function edit(Hopital $hopital)
    {
        return Inertia::render('Hopitals/Edit', [
            'hopital' => $hopital
        ]);
    }

}