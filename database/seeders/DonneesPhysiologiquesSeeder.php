<?php

namespace Database\Seeders;

use App\Models\DonneePhysiologique;
use App\Models\Patient;
use Illuminate\Database\Seeder;

class DonneesPhysiologiquesSeeder extends Seeder
{
    public function run()
    {
        $patients = Patient::all();

        foreach ($patients as $patient) {
            for ($i = 0; $i < rand(5, 20); $i++) {
                DonneePhysiologique::create([
                    'patient_id' => $patient->id_patients,
                    'timestamp' => now()->subHours(rand(1, 72)),
                    'frequence_cardiaque' => rand(60, 100),
                    'saturation_oxygene' => rand(90, 100),
                    'activite_physique' => rand(0, 100),
                    'qualite_air' => rand(80, 100),
                    'temperature' => rand(36.0, 38.5),
                ]);
            }
        }
    }
}