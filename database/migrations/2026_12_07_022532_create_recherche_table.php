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
        Schema::create('recherche', function (Blueprint $table) {
            $table->integer('id_recherche', true)->index('id_recherche');
            $table->text('terme_saisi');
            $table->date('date_recherche');
            $table->string('status', 200);

            $table->primary(['id_recherche']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('recherche');
    }
};
