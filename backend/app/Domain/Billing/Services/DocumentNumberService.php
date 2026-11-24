<?php

namespace App\Domain\Billing\Services;

use App\Models\DocumentSequence;
use Illuminate\Support\Facades\DB;

/**
 * S4 — ترقيم المستندات سنويًا (فواتير/إشعارات دائن) بلا تكرار أو فجوات.
 *
 * يستخدم قفل صف (lockForUpdate) + upsert آمن للسباق، ويعيد الترقيم
 * (1,2,...) ضمن سنة ميلادية.
 */
final class DocumentNumberService
{
    public const TYPE_INVOICE = 'invoice';

    public const TYPE_CREDIT_NOTE = 'credit_note';

    /* S10 — فواتير اشتراكات الباقات. */
    public const TYPE_SUBSCRIPTION_INVOICE = 'subscription_invoice';

    public static function next(string $type, ?int $year = null): int
    {
        $year ??= (int) now()->format('Y');

        return DB::transaction(function () use ($type, $year): int {
            $row = DocumentSequence::query()
                ->where('document', $type)
                ->where('year', $year)
                ->lockForUpdate()
                ->first();

            if ($row === null) {
                try {
                    $row = DocumentSequence::create([
                        'document' => $type,
                        'year' => $year,
                        'last_number' => 0,
                    ]);
                } catch (\Throwable $e) {
                    $row = DocumentSequence::query()
                        ->where('document', $type)
                        ->where('year', $year)
                        ->lockForUpdate()
                        ->firstOrFail();
                }
            }

            $row->last_number = (int) $row->last_number + 1;
            $row->save();

            return (int) $row->last_number;
        });
    }

    public static function format(string $type, int $number, ?int $year = null): string
    {
        $year ??= (int) now()->format('Y');
        $prefix = match ($type) {
            self::TYPE_CREDIT_NOTE => 'CN',
            self::TYPE_SUBSCRIPTION_INVOICE => 'SUB',
            default => 'INV',
        };

        return sprintf('%s-%d-%06d', $prefix, $year, $number);
    }
}
