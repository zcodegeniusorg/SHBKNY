<?php

namespace App\Support\Notifications;

use App\Models\AppNotification;
use App\Models\NotificationPreference;
use App\Models\User;
use Illuminate\Support\Facades\Mail;

final class NotificationService
{
    public static function send(User $user, string $type, string $title, ?string $body = null, array $data = []): AppNotification
    {
        $notification = AppNotification::create([
            'user_id' => $user->id,
            'type' => $type,
            'title' => $title,
            'body' => $body,
            'data' => $data === [] ? null : $data,
        ]);

        // Email channel (if enabled).
        if (self::channelEnabled($user, $type, 'email') && ! empty($user->email)) {
            try {
                Mail::raw((string) ($body ?? $title), function ($m) use ($user, $title): void {
                    $m->to($user->email)->subject($title);
                });
            } catch (\Throwable $e) {
                // لا تفشل العملية (الإشعار داخل التطبيق تم حفظه).
            }
        }

        return $notification;
    }

    public static function channelEnabled(User $user, string $type, string $channel): bool
    {
        // in_app always on.
        if ($channel === 'in_app') {
            return true;
        }

        $pref = NotificationPreference::query()
            ->where('user_id', $user->id)
            ->where('event_type', $type)
            ->where('channel', $channel)
            ->first();

        if ($pref === null) {
            // default: email on for all, sms/push off.
            return $channel === 'email';
        }

        return (bool) $pref->enabled;
    }

    public static function setPreference(User $user, string $type, string $channel, bool $enabled): NotificationPreference
    {
        return NotificationPreference::updateOrCreate(
            ['user_id' => $user->id, 'event_type' => $type, 'channel' => $channel],
            ['enabled' => $enabled],
        );
    }
}
