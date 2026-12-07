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
        Schema::create('mouvement_stocks', function (Blueprint $table) {
            $table->integer('id_movementu', true)->index('id_movementu');
            $table->string('type_mouvement', 100);
            $table->integer('quantite');
            $table->integer('quatite_apres');
            $table->date('date_movement');
            $table->integer('numerot_lot');
            $table->date('date_peremption');

            $table->primary(['id_movementu']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('mouvement_stocks');
    }
};
