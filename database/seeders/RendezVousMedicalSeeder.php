<?php

namespace Database\Seeders;

use App\Models\Patient;
use App\Models\Professionnel;
use App\Models\RendezVousMedical;
use Illuminate\Database\Seeder;

class RendezVousMedicalSeeder extends Seeder
{
    public function run()
    {
        $patients = Patient::all();
        $professionnels = Professionnel::where('disponible', true)->get();

        foreach ($patients as $patient) {
            for ($i = 0; $i < rand(1, 4); $i++) {
                RendezVousMedical::create([
                    'patient_id' => $patient->id_patients,
                    'professionnel_id' => $professionnels->random()->id_pro,
                    'date_heure' => now()->addDays(rand(1, 30))->addHours(rand(9, 17)),
                    'statut' => $this->getRandomStatut(),
                ]);
            }
        }
    }

    private function getRandomStatut()
    {
        $statuts = [
            'planifié',
            'confirmé',
            'annulé',
            'terminé',
        ];

        return $statuts[array_rand($statuts)];
    }
}