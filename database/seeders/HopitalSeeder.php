<?php

namespace Database\Seeders;

use App\Models\Hopital;
use Illuminate\Database\Seeder;

class HopitalSeeder extends Seeder
{
    public function run()
    {
        Hopital::create([
            'nom' => 'Hôpital Central',
            'adresse' => '1 Avenue de la Santé, 75000 Paris',
            'tel' => '0100000000',
            'email' => 'contact@hopital-central.fr',
        ]);

        Hopital::create([
            'nom' => 'Clinique du Nord',
            'adresse' => '45 Rue des Soins, 59000 Lille',
            'tel' => '0300000000',
            'email' => 'contact@clinique-nord.fr',
        ]);

        Hopital::factory()->count(3)->create();
    }
}