<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * S10 — الباقات والاشتراكات: تعريفات من DB، ميزات/حدود، اشتراكات المتاجر وفواتيرها.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('packages', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->text('description')->nullable();
            $table->unsignedBigInteger('price_minor');
            $table->unsignedInteger('duration_days');
            $table->boolean('is_active')->default(true);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('package_features', function (Blueprint $table) {
            $table->id();
            $table->foreignId('package_id')->constrained('packages')->cascadeOnDelete();
            $table->string('feature_key', 64);
            $table->string('label');
            $table->boolean('enabled')->default(true);
            $table->unsignedInteger('limit_value')->nullable();
            $table->timestamps();

            $table->unique(['package_id', 'feature_key']);
        });

        Schema::create('subscriptions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('store_id')->constrained('stores')->cascadeOnDelete();
            $table->foreignId('package_id')->constrained('packages')->restrictOnDelete();
            $table->string('status', 24)->default('active'); // active|cancelled|expired
            $table->timestamp('starts_at');
            $table->timestamp('ends_at');
            $table->timestamp('cancelled_at')->nullable();
            $table->timestamps();

            $table->index(['store_id', 'status', 'ends_at']);
        });

        Schema::create('subscription_invoices', function (Blueprint $table) {
            $table->id();
            $table->foreignId('subscription_id')->constrained('subscriptions')->cascadeOnDelete();
            $table->foreignId('store_id')->constrained('stores')->cascadeOnDelete();
            $table->string('number')->unique();
            $table->unsignedBigInteger('amount_minor')->default(0);
            $table->string('currency', 8);
            $table->string('status', 24)->default('paid'); // paid|due|refunded
            $table->string('gateway_reference')->nullable();
            $table->string('description')->nullable();
            $table->timestamp('issued_at');
            $table->timestamps();

            $table->index(['store_id', 'issued_at']);
        });

        /* تنبيهات الانتهاء — سجل إرسال لمنع التكرار اليومي. */
        Schema::create('subscription_reminders', function (Blueprint $table) {
            $table->id();
            $table->foreignId('subscription_id')->constrained('subscriptions')->cascadeOnDelete();
            $table->unsignedInteger('days_before');
            $table->timestamp('sent_at');
            $table->timestamps();

            $table->unique(['subscription_id', 'days_before']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('subscription_reminders');
        Schema::dropIfExists('subscription_invoices');
        Schema::dropIfExists('subscriptions');
        Schema::dropIfExists('package_features');
        Schema::dropIfExists('packages');
    }
};
