<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('medicament', function (Blueprint $table) {
            $table->integer('id_medicament', true)->index('id_medicament');
            $table->string('nom_comerciale', 200);
            $table->string('dossage', 200);
            $table->string('forme', 200);
            $table->text('description');
            $table->integer('prix_indicatif');

            $table->primary(['id_medicament']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('medicament');
    }
};
