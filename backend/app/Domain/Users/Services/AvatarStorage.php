<?php

namespace App\Domain\Users\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

final class AvatarStorage
{
    private const string DISK = 'public';

    private const string DIRECTORY = 'avatars';

    private const int MAX_TRIES = 8;

    public function store(UploadedFile $file): string
    {
        $this->ensureDisk();

        $name = $this->uniqueName($file->extension());

        return $file->storeAs(self::DIRECTORY, $name, self::DISK);
    }

    public function delete(?string $path): void
    {
        if ($path === null || $path === '') {
            return;
        }

        $this->ensureDisk();
        Storage::disk(self::DISK)->delete($path);
    }

    public function url(?string $path): ?string
    {
        if ($path === null || $path === '') {
            return null;
        }

        $this->ensureDisk();

        return Storage::disk(self::DISK)->url($path);
    }

    public function diskPath(string $path): string
    {
        return Storage::disk(self::DISK)->path($path);
    }

    private function ensureDisk(): void
    {
        if (! Storage::disk(self::DISK)->exists(self::DIRECTORY)) {
            Storage::disk(self::DISK)->makeDirectory(self::DIRECTORY);
        }
    }

    private function uniqueName(string $extension): string
    {
        $root = $extension === '' ? 'avatar' : 'avatar.'.$extension;

        for ($attempt = 1; $attempt <= self::MAX_TRIES; $attempt++) {
            $candidate = Str::random(32).'/'.$root;

            if (! Storage::disk(self::DISK)->exists($candidate)) {
                return $candidate;
            }
        }

        return Str::random(32).time().'/'.$root;
    }
}
