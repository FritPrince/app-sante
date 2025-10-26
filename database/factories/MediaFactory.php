<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Media>
 */
class MediaFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition()
{
    $types = ['image', 'video', 'document', 'audio'];
    $type = $this->faker->randomElement($types);
    
    return [
        'titre' => $this->faker->sentence(),
        'type_media' => $type,
        'chemin_fichier' => 'medias/' . $this->faker->uuid() . '.' . ($type === 'image' ? 'jpg' : ($type === 'video' ? 'mp4' : 'pdf')),
        'extension' => $type === 'image' ? 'jpg' : ($type === 'video' ? 'mp4' : 'pdf'),
        'taille' => $this->faker->numberBetween(1000, 1000000),
        'description' => $this->faker->paragraph(),
        'date_pub' => $this->faker->dateTimeBetween('-1 year', 'now'),
    ];
}
}
