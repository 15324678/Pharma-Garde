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
        Schema::create('paiement', function (Blueprint $table) {
            $table->integer('id_payement', true)->index('id_payement');
            $table->integer('montant');
            $table->string('operateur', 200);
            $table->integer('telephone_payeur');
            $table->string('reference_transaction', 100);
            $table->string('status', 100);
            $table->date('date_paiement');

            $table->primary(['id_payement']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('paiement');
    }
};
