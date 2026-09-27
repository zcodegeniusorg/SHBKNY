<?php

namespace App\Support\Api;

/**
 * النمط الموحد للمفاتيح الرمزية (settings / feature_flags / legal_pages ...).
 */
final class RouteKey
{
    public const string PATTERN = '/^[a-z0-9]+(?:[._-][a-z0-9]+)*$/';
}
