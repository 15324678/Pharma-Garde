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
        Schema::create('reservation', function (Blueprint $table) {
            $table->integer('id_reservation', true)->index('id_reservation');
            $table->integer('code_retrait');
            $table->date('date_reservation');
            $table->string('status_reservation', 100);
            $table->date('date_expiration');
            $table->integer('montant_total');
            $table->json('photo_ordonance');

            $table->primary(['id_reservation']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('reservation');
    }
};
