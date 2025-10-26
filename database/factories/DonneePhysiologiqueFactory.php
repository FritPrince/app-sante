<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Patient;


/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\DonneePhysiologique>
 */
class DonneePhysiologiqueFactory extends Factory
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
        'timestamp' => $this->faker->dateTimeBetween('-1 month', 'now'),
        'frequence_cardiaque' => $this->faker->numberBetween(60, 130),
        'saturation_oxygene' => $this->faker->numberBetween(85, 100),
        'activite_physique' => $this->faker->numberBetween(0, 100),
        'qualite_air' => $this->faker->numberBetween(0, 100),
        'temperature' => $this->faker->randomFloat(1, 36, 39),
    ];
}
}
