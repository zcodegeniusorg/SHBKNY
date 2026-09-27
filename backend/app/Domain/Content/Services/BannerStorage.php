<?php

namespace App\Domain\Content\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

/**
 * تخزين صور البانرات (ديسكتوب/موبايل) على القرص العام [3.8].
 *
 * التحقق من MIME/الحجم يتم في الـ Form Request قبل الوصول هنا.
 */
final class BannerStorage
{
    private const string DISK = 'public';

    private const string DIRECTORY = 'banners';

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

    /**
     * @param  list<string>  $paths
     */
    public function deleteMany(array $paths): void
    {
        $paths = array_values(array_filter($paths, fn (?string $p) => $p !== null && $p !== ''));

        if ($paths !== []) {
            Storage::disk(self::DISK)->delete($paths);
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
