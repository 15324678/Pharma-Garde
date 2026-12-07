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
        Schema::create('notification', function (Blueprint $table) {
            $table->integer('id_notification', true)->index('id_notification');
            $table->string('type', 100);
            $table->string('canal', 100);
            $table->string('status_envoi', 100);
            $table->date('date_envoi');
            $table->string('lue', 100);

            $table->primary(['id_notification']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('notification');
    }
};
