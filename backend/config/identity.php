<?php

return [

    /*
    |--------------------------------------------------------------------------
    | One-Time Passwords
    |--------------------------------------------------------------------------
    | OTP dimensions: digits/length, lifetime (seconds), max verification
    | attempts before the code is invalidated, and the resend cooldown.
    */

    /*
    | Testing phase (owner, 14/11/2026): no SMS provider yet. When false, a new
    | account is signed in right after registration and no OTP is sent. Keep
    | true in production once an SMS provider is connected (#71, #79).
    */
    'verification_required' => (bool) env('IDENTITY_VERIFICATION_REQUIRED', true),

    'otp' => [
        'length' => (int) env('IDENTITY_OTP_LENGTH', 6),
        'ttl' => (int) env('IDENTITY_OTP_TTL', 300),
        'max_attempts' => (int) env('IDENTITY_OTP_MAX_ATTEMPTS', 5),
        'resend_cooldown' => (int) env('IDENTITY_OTP_RESEND_COOLDOWN', 60),
        'digest' => 'sha256',
        'daily_cap' => (int) env('IDENTITY_OTP_DAILY_CAP', 10),
    ],

    /*
    |--------------------------------------------------------------------------
    | Delivery Channels
    |--------------------------------------------------------------------------
    | Email always falls back to the MAIL driver. SMS is stubbed behind a
    | driver adapter: 'log' writes to the log channel (development default).
    */

    'channels' => [
        'email' => (string) env('IDENTITY_EMAIL_CHANNEL', 'mail'),
        'sms' => (string) env('IDENTITY_SMS_CHANNEL', 'log'),
    ],

    /*
    |--------------------------------------------------------------------------
    | Contact Lookup Hashing
    |--------------------------------------------------------------------------
    | emails/phones are stored hashed (sha256) for unique-search lookups;
    | the digest salt below should be a long random string in production.
    */

    'hash_salt' => (string) env('IDENTITY_HASH_SALT', 'shbkny-dev'),
];
