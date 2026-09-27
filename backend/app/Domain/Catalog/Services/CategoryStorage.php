<?php

namespace App\Domain\Catalog\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

/**
 * تخزين صور التصنيفات على القرص العام [3.10] — نفس نمط `BrandStorage`
 * و`StoreStorage` ليظل بناء خدمات التخزين موحّدًا عبر الكيانات.
 */
final class CategoryStorage
{
    private const string DISK = 'public';

    private const string DIRECTORY = 'categories';

    public function store(UploadedFile $file): string
    {
        $this->ensureDisk();

        $root = $file->getClientOriginalExtension() !== ''
            ? 'img.'.$file->getClientOriginalExtension()
            : 'img';

        for ($attempt = 1; $attempt <= 8; $attempt++) {
            $candidate = Str::random(32).'/'.$root;

            if (! Storage::disk(self::DISK)->exists($candidate)) {
                return $file->storeAs(self::DIRECTORY, $candidate, self::DISK);
            }
        }

        return $file->storeAs(self::DIRECTORY, Str::random(32).time().'/'.$root, self::DISK);
    }

    public function delete(?string $path): void
    {
        if ($path !== '' && $path !== null) {
            Storage::disk(self::DISK)->delete($path);
        }
    }

    public function url(?string $path): ?string
    {
        if ($path === null || $path === '') {
            return null;
        }

        $this->ensureDisk();

        return Storage::disk(self::DISK)->url($path);
    }

    private function ensureDisk(): void
    {
        if (! Storage::disk(self::DISK)->exists(self::DIRECTORY)) {
            Storage::disk(self::DISK)->makeDirectory(self::DIRECTORY);
        }
    }
}
