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
        Schema::create('garde', function (Blueprint $table) {
            $table->integer('id_garde', true)->index('id_garde');
            $table->string('date_debut', 100);
            $table->string('date_fin', 100);
            $table->string('date_publication', 100);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('garde');
    }
};
