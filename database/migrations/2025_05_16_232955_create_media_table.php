<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('media', function (Blueprint $table) {
            $table->id(); 
            $table->string('titre');
            $table->enum('type_media', ['image', 'video', 'document', 'audio'])->default('image');
            $table->string('chemin_fichier');
            $table->string('extension')->nullable();
            $table->unsignedBigInteger('taille')->nullable(); 
            $table->text('description')->nullable();
            $table->timestamp('date_pub')->nullable(); 
            $table->timestamps();
        });

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('media');
    }
};
