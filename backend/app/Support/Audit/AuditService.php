<?php

namespace App\Support\Audit;

use App\Models\AuditLog;
use Illuminate\Database\Eloquent\Model;

final class AuditService
{
    /**
     * سجّل حدثًا تدقيقيًا بشكل موحّد.
     *
     * @param  Model|string  $entity  الكيان المتأثر أو نص يمثل نوعه.
     * @param  array<string, mixed>  $before  القيم قبل التغيير.
     * @param  array<string, mixed>  $after  القيم بعد التغيير.
     */
    public static function log(
        string $action,
        Model|string $entity,
        array $before = [],
        array $after = [],
        ?string $ref = null,
        ?Model $actor = null,
    ): AuditLog {
        $actor ??= auth()->user();

        if ($actor === null && $entity instanceof Model && method_exists($entity, 'getAuthIdentifier')) {
            $actor = $entity;
        }

        return AuditLog::create([
            'actor_type' => $actor ? $actor::class : null,
            'actor_id' => $actor?->getKey(),
            'action' => $action,
            'entity_type' => is_object($entity) ? $entity::class : $entity,
            'entity_id' => is_object($entity) ? (string) $entity->getKey() : null,
            'old_values' => $before === [] ? null : $before,
            'new_values' => $after === [] ? null : $after,
            'ref' => $ref,
            'ip' => request()->ip(),
            'user_agent' => request()->userAgent(),
        ]);
    }
}
