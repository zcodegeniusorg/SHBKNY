<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // عمولة المنصة الخاصة بالباقة بنقاط أساسية (1000 = 10%). null = العمولة الافتراضية.
        Schema::table('packages', fn (Blueprint $t) => $t->unsignedInteger('commission_bps')->nullable());
    }

    public function down(): void
    {
        Schema::table('packages', fn (Blueprint $t) => $t->dropColumn('commission_bps'));
    }
};
