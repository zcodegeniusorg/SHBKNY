<?php

namespace App\Domain\Stores\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Store;
use App\Models\StoreMember;
use App\Models\User;
use App\Support\Api\ApiException;
use App\Support\Api\ApiResponse;
use App\Support\Api\ErrorCode;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

/** فريق المتجر: المالك فقط يدير الأعضاء. الأدوار: staff (إدارة الطلبات والمنتجات) و accountant (دفاتر وتقرير ربح بالقراءة). */
class StoreTeamController extends Controller
{
    public function index(Store $store): JsonResponse
    {
        $this->authorize('delete', $store);

        return ApiResponse::success($store->members()->with('user:id,name,email')->where('role', '!=', 'owner')->get()->map(fn (StoreMember $m) => [
            'id' => $m->id, 'role' => $m->role, 'name' => $m->user?->name, 'email' => $m->user?->email,
        ]));
    }

    public function store(Request $request, Store $store): JsonResponse
    {
        $this->authorize('delete', $store);
        $data = $request->validate(['email' => ['required', 'email'], 'role' => ['required', Rule::in(['staff', 'accountant'])]]);

        $user = User::query()->where('email', $data['email'])->first();
        if (! $user) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'لا يوجد مستخدم بهذا البريد. يجب أن يسجّل حسابًا أولًا.');
        }
        if ($store->isOwner($user)) {
            throw new ApiException(ErrorCode::VALIDATION_ERROR, 'هذا المستخدم هو مالك المتجر.');
        }

        $m = $store->members()->updateOrCreate(['user_id' => $user->id], ['role' => $data['role']]);

        return ApiResponse::success(['id' => $m->id, 'role' => $m->role], [], 201);
    }

    public function destroy(Store $store, int $member): JsonResponse
    {
        $this->authorize('delete', $store);
        $store->members()->where('role', '!=', 'owner')->findOrFail($member)->delete();

        return ApiResponse::success(['deleted' => true]);
    }
}
