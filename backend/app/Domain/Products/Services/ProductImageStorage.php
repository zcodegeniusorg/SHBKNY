<?php

namespace App\Domain\Products\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

/**
 * تخزين ملفات المنتج (Gallery/فيديو فقط يُحفظ رابط، الصور تُخزَّن محليًا) [2.7].
 *
 * التحقق من MIME/الحجم يتم في الـ Form Request قبل الوصول هنا؛ المعالجة
 * (ضغط/أحجام) لاحقًا في Job خلفي على S3 — هنا التخزين الأساسي.
 */
final class ProductImageStorage
{
    private const string DISK = 'public';

    private const string DIRECTORY = 'products';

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

    /**
     * نسخ ملف موجود إلى مسار جديد (يُستعمل عند نسخ منتج — CopyProductAction).
     */
    public function copy(string $path): string
    {
        $this->ensureDisk();

        $disk = Storage::disk(self::DISK);
        $contents = $disk->get($path);

        if ($contents === null) {
            return $path;
        }

        $root = pathinfo($path, PATHINFO_EXTENSION) !== ''
            ? 'img.'.pathinfo($path, PATHINFO_EXTENSION)
            : 'img';

        for ($attempt = 1; $attempt <= 8; $attempt++) {
            $candidate = Str::random(32).'/'.$root;

            if (! $disk->exists($candidate)) {
                $disk->put(self::DIRECTORY.'/'.$candidate, $contents);

                return self::DIRECTORY.'/'.$candidate;
            }
        }

        $candidate = Str::random(32).time().'/'.$root;
        $disk->put(self::DIRECTORY.'/'.$candidate, $contents);

        return self::DIRECTORY.'/'.$candidate;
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
