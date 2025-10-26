<?php

namespace Database\Factories;

use App\Models\Hopital;
use Illuminate\Database\Eloquent\Factories\Factory;

class HopitalFactory extends Factory
{
    protected $model = Hopital::class;

    public function definition()
{
    return [
        'nom' => $this->faker->company() . ' Hospital',
        'adresse' => $this->faker->address(),
        'tel' => $this->faker->phoneNumber(),
        'email' => $this->faker->companyEmail(),
        'image' => 'default-hospital.jpg',
    ];
}
}
