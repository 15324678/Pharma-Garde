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
        Schema::create('utilisateur', function (Blueprint $table) {
            $table->integer('id_utilisateur', true)->index('id_utilisateur');
            $table->string('nom', 200);
            $table->string('prenom', 200);
            $table->string('email', 100);
            $table->integer('telephone');
            $table->integer('role');
            $table->string('langue', 100);
            $table->string('jeton_fcm', 100);
            $table->string('date_creation', 100);

            $table->primary(['id_utilisateur']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('utilisateur');
    }
};
