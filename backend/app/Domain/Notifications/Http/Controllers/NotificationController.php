<?php

namespace App\Domain\Notifications\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\AppNotification;
use App\Models\NotificationPreference;
use App\Support\Api\Pagination;
use App\Support\Notifications\NotificationService;
use App\Support\Notifications\NotificationType;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class NotificationController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $rows = AppNotification::query()
            ->where('user_id', $request->user()->id)
            ->latest('id')
            ->paginate(Pagination::perPage($request));

        return \App\Support\Api\ApiResponse::paginate(\App\Domain\Notifications\Http\Resources\NotificationResource::collection($rows));
    }

    public function unreadCount(Request $request): JsonResponse
    {
        $count = AppNotification::query()
            ->where('user_id', $request->user()->id)
            ->whereNull('read_at')
            ->count();

        return \App\Support\Api\ApiResponse::success(['count' => $count]);
    }

    public function markRead(Request $request, AppNotification $notification): JsonResponse
    {
        if ((int) $notification->user_id !== (int) $request->user()->id) {
            throw new \App\Support\Api\ApiException(\App\Support\Api\ErrorCode::FORBIDDEN, 'لا يمكنك تعديل إشعار غيرك.');
        }

        if ($notification->read_at === null) {
            $notification->read_at = now();
            $notification->save();
        }

        return \App\Support\Api\ApiResponse::success(new \App\Domain\Notifications\Http\Resources\NotificationResource($notification));
    }

    public function markAllRead(Request $request): JsonResponse
    {
        AppNotification::query()
            ->where('user_id', $request->user()->id)
            ->whereNull('read_at')
            ->update(['read_at' => now()]);

        return \App\Support\Api\ApiResponse::success(['ok' => true]);
    }

    public function preferences(Request $request): JsonResponse
    {
        $user = $request->user();
        $prefs = NotificationPreference::query()
            ->where('user_id', $user->id)
            ->get()
            ->groupBy('event_type');

        $data = [];
        foreach (NotificationType::all() as $type) {
            $channels = [];
            foreach (['in_app', 'email'] as $ch) {
                $p = $prefs->get($type)?->firstWhere('channel', $ch);
                $channels[$ch] = $p !== null ? (bool) $p->enabled : ($ch === 'in_app' ? true : true);
            }
            $data[] = ['event_type' => $type, 'channels' => $channels];
        }

        return \App\Support\Api\ApiResponse::success($data);
    }

    public function updatePreferences(Request $request): JsonResponse
    {
        $user = $request->user();
        $items = $request->validate([
            'preferences' => ['required', 'array'],
            'preferences.*.event_type' => ['required', 'string'],
            'preferences.*.channel' => ['required', 'string', 'in:in_app,email'],
            'preferences.*.enabled' => ['required', 'boolean'],
        ])['preferences'];

        foreach ($items as $p) {
            NotificationService::setPreference($user, $p['event_type'], $p['channel'], (bool) $p['enabled']);
        }

        return \App\Support\Api\ApiResponse::success(['ok' => true]);
    }
}
