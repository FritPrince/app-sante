<?php

namespace Database\Seeders;

use App\Models\Patient;
use App\Models\User;
use Illuminate\Database\Seeder;

class PatientSeeder extends Seeder
{
    public function run()
    {
        $users = User::where('role', 'patient')->get();

        foreach ($users as $user) {
            Patient::create([
                'user_id' => $user->id_users,
                'historique_medic' => $this->getRandomHistorique(),
                'facteurs_declenchants' => $this->getRandomFacteurs(),
            ]);
        }
    }

    private function getRandomHistorique()
    {
        $historiques = [
            'Asthme chronique',
            'Diabète type 2',
            'Hypertension artérielle',
            'Antécédents cardiaques',
            'Aucun antécédent notable',
            'Allergies multiples',
        ];

        return $historiques[array_rand($historiques)];
    }

    private function getRandomFacteurs()
    {
        $facteurs = [
            'Stress',
            'Allergènes',
            'Effort physique',
            'Pollution',
            'Changements climatiques',
            'Inconnus',
        ];

        return $facteurs[array_rand($facteurs)];
    }
}