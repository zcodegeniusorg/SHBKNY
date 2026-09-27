<?php

namespace Tests;

use Database\Seeders\RolePermissionSeeder;
use Illuminate\Auth\AuthManager;
use Illuminate\Foundation\Testing\TestCase as BaseTestCase;
use Illuminate\Support\Facades\Schema;

abstract class TestCase extends BaseTestCase
{
    protected function setUp(): void
    {
        parent::setUp();

        if (Schema::hasTable('roles')) {
            $this->seed(RolePermissionSeeder::class);
        }
    }

    protected function freshAuth(): static
    {
        $this->app->make(AuthManager::class)->forgetGuards();

        return $this;
    }
}
