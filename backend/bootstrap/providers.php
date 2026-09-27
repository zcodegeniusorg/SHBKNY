<?php

use App\Providers\AppServiceProvider;
use App\Providers\RouteServiceProvider;
use Laravel\Sanctum\SanctumServiceProvider;

return [
    AppServiceProvider::class,
    RouteServiceProvider::class,
    SanctumServiceProvider::class,
];
