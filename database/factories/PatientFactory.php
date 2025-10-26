<?php

namespace Database\Factories;

use App\Models\Patient;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Patient>
 */
class PatientFactory extends Factory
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
        'modele' => $this->faker->randomElement(['CareSync Pro', 'VitalTrack Plus', 'HealthGuard 3000']),
        'date_activation' => now(),
        'date_expir' => now()->addYears(2),
    ];
}
}
