<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('email')->nullable()->change();
            $table->string('phone')->nullable()->unique()->after('email');
            $table->timestamp('phone_verified_at')->nullable()->after('email_verified_at');
            $table->string('email_hash')->nullable()->after('phone_verified_at');
            $table->string('phone_hash')->nullable()->after('email_hash');
            $table->string('role')->default('customer')->after('phone_hash');
            $table->boolean('is_active')->default(true)->after('role');
            $table->string('locale', 5)->default('ar')->after('is_active');
            $table->string('currency', 3)->default('egp')->after('locale');
            $table->timestamp('last_login_at')->nullable()->after('currency');

            $table->index('email_hash');
            $table->index('phone_hash');
            $table->index('role');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropIndex(['email_hash']);
            $table->dropIndex(['phone_hash']);
            $table->dropIndex(['role']);
            $table->dropColumn([
                'phone', 'phone_verified_at', 'email_hash', 'phone_hash',
                'role', 'is_active', 'locale', 'currency', 'last_login_at',
            ]);
        });
    }
};
