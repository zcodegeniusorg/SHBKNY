<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Loyalty points (S9)
    |--------------------------------------------------------------------------
    */
    'earn_rate' => (int) env('LOYALTY_EARN_RATE', 1),          // points per 1 currency unit spent
    'minor_per_point' => (int) env('LOYALTY_MINOR_PER_POINT', 10), // minor units per point when redeeming
    'min_redeem_points' => (int) env('LOYALTY_MIN_REDEEM', 100),
];
