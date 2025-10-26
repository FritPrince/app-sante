<?php

namespace Database\Factories;
use App\Models\Patient;
use App\Models\Professionnel;


use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\RendezVousMedical>
 */
class RendezVousMedicalFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition()
{
    return [
        'patient_id' => Patient::factory(),
        'professionnel_id' => Professionnel::factory(),
        'date_heure' => $this->faker->dateTimeBetween('now', '+1 month'),
        'statut' => $this->faker->randomElement(['en_attente', 'confirme', 'annule']),
    ];
}
}
