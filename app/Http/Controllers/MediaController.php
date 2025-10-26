<?php

namespace App\Http\Controllers;

use App\Models\Media;
use App\Models\Patient;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class MediaController extends Controller
{
    public function index()
    {
        $medias = Media::with('patients.user')
            ->latest()
            ->paginate(10);

        return Inertia::render('Medias/Index', [
            'medias' => $medias,
            'patients' => Patient::with('user')->get()
        ]);
    }

    public function create()
    {
        return Inertia::render('Medias/Create', [
            'patients' => Patient::with('user')->get()
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'titre' => 'required|string|max:255',
            'type_media' => 'required|in:image,video,document,audio',
            'fichier' => 'required|file',
            'description' => 'nullable|string',
            'patients' => 'nullable|array',
            'patients.*' => 'exists:patients,id'
        ]);

        $file = $request->file('fichier');
        $path = $file->store('medias', 'public');

        $media = Media::create([
            'titre' => $request->titre,
            'type_media' => $request->type_media,
            'chemin_fichier' => $path,
            'extension' => $file->extension(),
            'taille' => $file->getSize(),
            'description' => $request->description,
            'date_pub' => now()
        ]);

        if ($request->patients) {
            $media->patients()->sync($request->patients);
        }

        return redirect()->route('medias.index')
            ->with('success', 'Média créé avec succès.');
    }

    public function show(Media $media)
{
    // Ajoutez l'URL publique du fichier
    $media->url = Storage::disk('public')->url($media->chemin_fichier);
    
    return Inertia::render('Medias/Show', [
        'media' => $media->load('patients.user')
    ]);
}

    public function edit(Media $media)
    {
        return Inertia::render('Medias/Edit', [
            'media' => $media->load('patients'),
            'patients' => Patient::with('user')->get()
        ]);
    }

    public function update(Request $request, Media $media)
    {
        $request->validate([
            'titre' => 'required|string|max:255',
            'type_media' => 'required|in:image,video,document,audio',
            'fichier' => 'nullable|file',
            'description' => 'nullable|string',
            'patients' => 'nullable|array',
            'patients.*' => 'exists:patients,id'
        ]);

        $data = [
            'titre' => $request->titre,
            'type_media' => $request->type_media,
            'description' => $request->description
        ];

        if ($request->hasFile('fichier')) {
            // Supprimer l'ancien fichier
            Storage::disk('public')->delete($media->chemin_fichier);

            $file = $request->file('fichier');
            $path = $file->store('medias', 'public');

            $data = array_merge($data, [
                'chemin_fichier' => $path,
                'extension' => $file->extension(),
                'taille' => $file->getSize()
            ]);
        }

        $media->update($data);

        $media->patients()->sync($request->patients ?? []);

        return redirect()->route('medias.index')
            ->with('success', 'Média mis à jour avec succès.');
    }

    public function destroy(Media $media)
    {
        Storage::disk('public')->delete($media->chemin_fichier);
        $media->delete();

        return redirect()->route('medias.index')
            ->with('success', 'Média supprimé avec succès.');
    }
}