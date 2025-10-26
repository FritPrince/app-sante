<?php

namespace Database\Seeders;

use App\Models\Bracelet;
use App\Models\Patient;
use Illuminate\Database\Seeder;

class BraceletSeeder extends Seeder
{
    public function run()
    {
        $patients = Patient::all();

        foreach ($patients as $patient) {
            Bracelet::create([
                'patient_id' => $patient->id_patients,
                'modele' => 'Modèle ' . rand(100, 999),
                'date_activation' => now()->subDays(rand(1, 365)),
                'date_expir' => now()->addDays(rand(180, 730)),
            ]);
        }
    }
}