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
        Schema::table('pharmacie', function (Blueprint $table) {
            $table->foreign(['id_phamacie'], 'pharmacie_ibfk_1')->references(['id_ville'])->on('ville')->onUpdate('restrict')->onDelete('restrict');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('pharmacie', function (Blueprint $table) {
            $table->dropForeign('pharmacie_ibfk_1');
        });
    }
};
