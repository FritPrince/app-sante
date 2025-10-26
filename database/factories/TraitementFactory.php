<?php

namespace Database\Factories;
use App\Models\Patient;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Traitement>
 */
class TraitementFactory extends Factory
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
        'medoc' => $this->faker->randomElement([
            'Ventoline',
            'Symbicort',
            'Seretide',
            'Singulair',
            'Xolair'
        ]),
        'posologie' => $this->faker->randomElement([
            '1 comprimé matin et soir',
            '2 pulvérisations 2x/jour',
            '1 dose au besoin',
            '1 injection/mois'
        ]),
        'date_deb' => now()->subDays(rand(1, 30)),
        'date_fin' => now()->addDays(rand(30, 180)),
    ];
}
}
