<?php

namespace Database\Seeders;

use App\Models\Professionnel;
use App\Models\User;
use Illuminate\Database\Seeder;

class ProfessionnelSeeder extends Seeder
{
    public function run()
    {
        $users = User::where('role', 'professionnel')->get();
        $hopitalIds = \App\Models\Hopital::pluck('id_hop');

        foreach ($users as $user) {
            Professionnel::create([
                'user_id' => $user->id_users,
                'hopital_id' => $hopitalIds->random(),
                'specialite' => $this->getRandomSpecialite(),
                'disponible' => rand(0, 1),
            ]);
        }
    }

    private function getRandomSpecialite()
    {
        $specialites = [
            'Cardiologie',
            'Neurologie',
            'Pneumologie',
            'Pédiatrie',
            'Gériatrie',
            'Médecine générale',
            'Kinésithérapie',
            'Infirmier',
        ];

        return $specialites[array_rand($specialites)];
    }
}