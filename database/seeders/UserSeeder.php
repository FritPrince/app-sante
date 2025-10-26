<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run()
    {
        // Admin
        User::create([
            'name' => 'Admin',
            'dateNaissance' => '1980-01-01',
            'sexe' => 'M',
            'adresse' => '123 Rue Admin',
            'role' => 'admin',
            'email' => 'admin@example.com',
            'password' => Hash::make('password'),
        ]);

        // Professionnels
        User::factory()->count(5)->create([
            'role' => 'professionnel',
            'name' => fake()->lastName(),
            'dateNaissance' => fake()->date(),
            'sexe' => fake()->randomElement(['M', 'F']),
            'adresse' => fake()->address(),
        ]);

        // Patients
        User::factory()->count(20)->create([
            'role' => 'patient',
            'name' => fake()->lastName(),
            'dateNaissance' => fake()->date(),
            'sexe' => fake()->randomElement(['M', 'F']),
            'adresse' => fake()->address(),
        ]);
    }
}