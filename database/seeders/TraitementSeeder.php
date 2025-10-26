<?php

namespace Database\Seeders;

use App\Models\Patient;
use App\Models\Traitement;
use Illuminate\Database\Seeder;

class TraitementSeeder extends Seeder
{
    public function run()
    {
        $patients = Patient::all();

        foreach ($patients as $patient) {
            for ($i = 0; $i < rand(1, 3); $i++) {
                Traitement::create([
                    'patient_id' => $patient->id_patients,
                    'medoc' => $this->getRandomMedicament(),
                    'posologie' => $this->getRandomPosologie(),
                    'date_deb' => now()->subDays(rand(1, 30)),
                    'date_fin' => now()->addDays(rand(7, 90)),
                ]);
            }
        }
    }

    private function getRandomMedicament()
    {
        $medicaments = [
            'Paracétamol',
            'Ibuprofène',
            'Ventoline',
            'Cortisone',
            'Antihistaminique',
            'Antibiotique',
        ];

        return $medicaments[array_rand($medicaments)];
    }

    private function getRandomPosologie()
    {
        $posologies = [
            '1 comprimé matin et soir',
            '2 comprimés par jour',
            '1 dose en cas de crise',
            '1 application quotidienne',
            '3 fois par jour après les repas',
        ];

        return $posologies[array_rand($posologies)];
    }
}