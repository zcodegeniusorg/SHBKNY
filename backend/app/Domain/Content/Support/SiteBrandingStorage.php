<?php

namespace App\Domain\Content\Support;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

/**
 * تخزين صور هوية المنصة (الشعار، صور الرئيسية) على القرص العام.
 *
 * نفس نمط `StoreStorage` لكن بمجلد `site/` — القيم تُخزَّن كمسارات
 * سلسة في جدول `settings` (key: `site.logo_url` مثلًا) وتُشتَق URLs
 * عند العرض. استبدال الصورة = حفظ المسار الجديد + حذف الملف القديم.
 */
final class SiteBrandingStorage
{
    private const string DISK = 'public';

    private const string DIRECTORY = 'site';

    private const int MAX_TRIES = 8;

    /**
     * يرفع الملف ويحذف الملف القديم إن وُجد، ثم يعيد المسار الجديد.
     */
    public static function replace(?UploadedFile $file, ?string $oldPath): ?string
    {
        if ($file === null) {
            return null;
        }

        self::ensureDisk();

        $path = $file->storeAs(self::DIRECTORY, self::uniqueName($file->extension()), self::DISK);

        self::delete($oldPath);

        return $path;
    }

    public static function delete(?string $path): void
    {
        if ($path === null || $path === '') {
            return;
        }

        self::ensureDisk();
        Storage::disk(self::DISK)->delete($path);
    }

    /**
     * يحول مسار تخزين إلى URL عام — null إن لم يكن هناك مسار.
     */
    public static function url(?string $path): ?string
    {
        if ($path === null || $path === '') {
            return null;
        }

        self::ensureDisk();

        return Storage::disk(self::DISK)->url($path);
    }

    private static function ensureDisk(): void
    {
        if (! Storage::disk(self::DISK)->exists(self::DIRECTORY)) {
            Storage::disk(self::DISK)->makeDirectory(self::DIRECTORY);
        }
    }

    private static function uniqueName(string $extension): string
    {
        $root = $extension === '' ? 'img' : 'img.'.$extension;

        for ($attempt = 1; $attempt <= self::MAX_TRIES; $attempt++) {
            $candidate = Str::random(32).'/'.$root;

            if (! Storage::disk(self::DISK)->exists($candidate)) {
                return $candidate;
            }
        }

        return Str::random(32).time().'/'.$root;
    }
}
