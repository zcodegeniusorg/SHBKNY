<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * S4 — عدّادات ترقيم المستندات (فواتير/إشعارات دائن).
 *
 * صف واحد لكل (نوع المستند، السنة) مع قفل صف عند الترقيم لضمان
 * أرقام متسلسلة بلا تكرار أو فجوات حتى مع الطلبات المتزامنة.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('document_sequences', function (Blueprint $table) {
            $table->id();
            $table->string('document', 16);
            $table->unsignedSmallInteger('year');
            $table->unsignedBigInteger('last_number')->default(0);
            $table->timestamps();

            $table->unique(['document', 'year']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('document_sequences');
    }
};
