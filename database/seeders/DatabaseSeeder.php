<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run()
    {
        // Augmentation de la mémoire allouée
        ini_set('memory_limit', '1024M');
        
        // Désactivation complète des logs
        DB::connection()->disableQueryLog();
        
        // Désactivation de l'évent tracking
        DB::connection()->unsetEventDispatcher();

        // 1. Création des administrateurs (sans factory)
        DB::table('users')->insert([
            'name' => 'Admin',
            'email' => 'admin@caresync.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
            'adresse' => '123 Rue Admin',
            'dateNaissance' => '1980-01-01',
            'sexe' => 'M',
            'created_at' => now(),
            'updated_at' => now()
        ]);

        // 2. Création des hôpitaux (insertion directe)
       // 2. Création des hôpitaux (corrigé)
$hopitalIds = [];
$hopitalsData = [
    [
        'nom' => 'Hôpital Central', 
        'adresse' => '1 Rue Principale', 
        'tel' => '0102030405', 
        'email' => 'contact@central.com',
        'created_at' => now(),
        'updated_at' => now()
    ],
    [
        'nom' => 'Clinique du Cœur', 
        'adresse' => '5 Avenue Santé', 
        'tel' => '0504030201', 
        'email' => 'contact@coeur.com',
        'created_at' => now(),
        'updated_at' => now()
    ]
];

// Insertion séparée pour chaque hôpital
foreach ($hopitalsData as $hopital) {
    $hopitalIds[] = DB::table('hopitals')->insertGetId($hopital);
}

        // 3. Création des professionnels (méthode optimisée)
        $professionnels = [];
        $specialites = ['Pneumologie', 'Cardiologie', 'Neurologie'];
        
        for ($i = 1; $i <= 3; $i++) {
            $user = DB::table('users')->insertGetId([
                'name' => 'Dr. ' . ['Dupont', 'Martin', 'Bernard'][$i-1],
                'email' => 'dr' . $i . '@caresync.com',
                'password' => Hash::make('password'),
                'role' => 'professionnel',
                'created_at' => now(),
                'updated_at' => now()
            ]);
            
            $professionnels[] = DB::table('professionnels')->insertGetId([
                'user_id' => $user,
                'hopital_id' => $i % 2 + 1, // Alterne entre les 2 hôpitaux
                'specialite' => $specialites[$i-1],
                'disponible' => true,
                'created_at' => now(),
                'updated_at' => now()
            ]);
        }

        // 4. Création des patients avec données associées
        for ($i = 1; $i <= 10; $i++) { // Réduit à 10 patients
            // Création utilisateur patient
            $user = DB::table('users')->insertGetId([
                'name' => 'Patient ' . $i,
                'email' => 'patient' . $i . '@caresync.com',
                'password' => Hash::make('password'),
                'role' => 'patient',
                'adresse' => $i . ' Rue des Patients',
                'dateNaissance' => now()->subYears(rand(18, 80))->format('Y-m-d'),
                'sexe' => ['M', 'F'][rand(0, 1)],
                'created_at' => now(),
                'updated_at' => now()
            ]);
            
            // Création patient
            $patient = DB::table('patients')->insertGetId([
                'user_id' => $user,
                'historique_medic' => 'Historique médical pour patient ' . $i,
                'facteurs_declenchants' => ['Stress', 'Allergies', 'Exercice'][rand(0, 2)],
                'created_at' => now(),
                'updated_at' => now()
            ]);
            
            // Bracelet
            DB::table('bracelets')->insert([
                'patient_id' => $patient,
                'modele' => ['CareSync Pro', 'VitalTrack Plus'][rand(0, 1)],
                'date_activation' => now()->subDays(rand(1, 30)),
                'date_expir' => now()->addYears(2),
                'created_at' => now(),
                'updated_at' => now()
            ]);
            
            // Données physiologiques (3 par patient)
            for ($j = 0; $j < 3; $j++) {
                DB::table('donnees_physiologiques')->insert([
                    'patient_id' => $patient,
                    'timestamp' => now()->subDays($j),
                    'frequence_cardiaque' => rand(60, 130),
                    'saturation_oxygene' => rand(85, 100),
                    'activite_physique' => rand(0, 100),
                    'qualite_air' => rand(0, 100),
                    'temperature' => round(36 + mt_rand() / mt_getrandmax() * 3, 1),
                    'created_at' => now(),
                    'updated_at' => now()
                ]);
            }
            
            // Traitements (1-2 par patient)
            $traitements = ['Ventoline', 'Symbicort', 'Seretide'];
            DB::table('traitements')->insert([
                'patient_id' => $patient,
                'medoc' => $traitements[rand(0, 2)],
                'posologie' => ['1 comprimé/jour', '2 doses/jour'][rand(0, 1)],
                'date_deb' => now()->subDays(rand(1, 30)),
                'date_fin' => now()->addDays(rand(30, 180)),
                'created_at' => now(),
                'updated_at' => now()
            ]);
            
            // Association professionnels (1-2)
            $profs = array_rand($professionnels, rand(1, 2));
            foreach ((array)$profs as $prof) {
                DB::table('pro_patients')->insert([
                    'professionnel_id' => $professionnels[$prof],
                    'patient_id' => $patient,
                    'created_at' => now(),
                    'updated_at' => now()
                ]);
            }
            
            // Libération mémoire explicite
            if ($i % 5 === 0) {
                gc_collect_cycles();
            }
        }

        // 5. Création des rendez-vous (10 au lieu de 20)
        for ($i = 0; $i < 10; $i++) {
            DB::table('rendez_vous_medicals')->insert([
                'patient_id' => rand(1, 10),
                'professionnel_id' => $professionnels[rand(0, 2)],
                'date_heure' => now()->addDays(rand(1, 30)),
                'statut' => ['en_attente', 'confirme', 'annule'][rand(0, 2)],
                'created_at' => now(),
                'updated_at' => now()
            ]);
        }

        // 6. Création des médias (3 au lieu de 5)
        $medias = [];
        $types = ['image', 'video', 'document'];
        for ($i = 0; $i < 3; $i++) {
            $medias[] = DB::table('media')->insertGetId([
                'titre' => 'Media ' . ($i+1),
                'type_media' => $types[$i],
                'chemin_fichier' => 'medias/media' . ($i+1) . ($types[$i] === 'image' ? '.jpg' : ($types[$i] === 'video' ? '.mp4' : '.pdf')),
                'extension' => $types[$i] === 'image' ? 'jpg' : ($types[$i] === 'video' ? 'mp4' : 'pdf'),
                'taille' => rand(100000, 1000000),
                'description' => 'Description pour media ' . ($i+1),
                'date_pub' => now()->subDays(rand(1, 30)),
                'created_at' => now(),
                'updated_at' => now()
            ]);
        }

        // Association médias-patients
        for ($i = 1; $i <= 10; $i++) {
            $mediaIds = array_rand($medias, rand(1, 2));
            foreach ((array)$mediaIds as $mediaId) {
                DB::table('media_patient')->insert([
                    'media_id' => $medias[$mediaId],
                    'patient_id' => $i,
                    'created_at' => now(),
                    'updated_at' => now()
                ]);
            }
        }
    }
}