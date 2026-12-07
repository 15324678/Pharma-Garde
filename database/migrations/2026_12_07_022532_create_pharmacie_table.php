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
        Schema::create('pharmacie', function (Blueprint $table) {
            $table->integer('id_phamacie', true)->index('id_phamacie');
            $table->string('nom_pharmacie', 100);
            $table->string('adresse', 200);
            $table->integer('telephone');
            $table->string('status', 100);
            $table->date('date_valide');

            $table->primary(['id_phamacie']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pharmacie');
    }
};
