<?php

namespace Database\Seeders;

use App\Models\Media;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class MediaSeeder extends Seeder
{
    public function run()
    {
        $types = [
            'image' => ['jpg', 'jpeg', 'png', 'gif'],
            'video' => ['mp4', 'mov', 'avi'],
            'document' => ['pdf', 'docx'],
            'audio' => ['mp3', 'wav']
        ];

        for ($i = 1; $i <= 15; $i++) {
            // Sélection aléatoire d'un type et de son extension
            $type = array_rand($types);
            $extension = $types[$type][array_rand($types[$type])];
            
            // Génération de données factices pour les fichiers
            $chemin = 'media/' . Str::random(40) . '.' . $extension;
            $taille = rand(100000, 5000000); // Entre 100KB et 5MB

            Media::create([
                'titre' => $this->getTitreByType($type) . ' ' . $i,
                'type_media' => $type,
                'chemin_fichier' => $chemin,
                'extension' => $extension,
                'taille' => $taille,
                'description' => $this->getDescriptionByType($type),
                'date_pub' => now()->subDays(rand(1, 90)),
            ]);
        }
    }

    private function getTitreByType($type)
    {
        $titres = [
            'image' => 'Image médicale',
            'video' => 'Tutoriel santé',
            'document' => 'Document médical',
            'audio' => 'Podcast santé',
        ];

        return $titres[$type];
    }

    private function getDescriptionByType($type)
    {
        $descriptions = [
            'image' => 'Une image illustrant un concept médical important.',
            'video' => 'Une vidéo éducative pour mieux comprendre votre santé.',
            'document' => 'Un document contenant des informations médicales.',
            'audio' => 'Une discussion audio avec des experts médicaux.',
        ];

        return $descriptions[$type];
    }
}