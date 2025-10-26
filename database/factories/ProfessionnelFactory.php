<?php

namespace Database\Factories;
use App\Models\User;
use App\Models\Hopital;


use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Professionnel>
 */
class ProfessionnelFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition()
{
    return [
        'user_id' => User::factory(['role' => 'professionnel']),
        'hopital_id' => Hopital::factory(),
        'specialite' => $this->faker->randomElement([
            'Pneumologie',
            'Cardiologie',
            'Neurologie',
            'Médecine générale'
        ]),
        'disponible' => $this->faker->boolean(80),
    ];
}
}
