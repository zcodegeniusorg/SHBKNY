<?php

namespace App\Support\Api;

use Illuminate\Contracts\Pagination\Paginator;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use stdClass;

final class ApiResponse
{
    /**
     * صيغة النجاح الموحدة:
     * {data, meta, errors: []}
     */
    public static function success(mixed $data = null, array $meta = [], int $status = 200): JsonResponse
    {
        return response()->json([
            'data' => $data ?? new stdClass,
            'meta' => empty($meta) ? new stdClass : $meta,
            'errors' => [],
        ], $status);
    }

    /**
     * صيغة الخطأ الموحدة:
     * {data: {}, meta: {}, errors: [{code, message, details?}]}
     */
    public static function error(
        ErrorCode|string $code,
        string $message,
        ?int $status = null,
        array $details = [],
        array $meta = [],
    ): JsonResponse {
        $error = [
            'code' => $code instanceof ErrorCode ? $code->value : $code,
            'message' => $message,
        ];

        if ($details !== []) {
            $error['details'] = $details;
        }

        return response()->json([
            'data' => new stdClass,
            'meta' => empty($meta) ? new stdClass : $meta,
            'errors' => [$error],
        ], $status ?? ($code instanceof ErrorCode ? $code->status() : 500));
    }

    /**
     * استجابة موحدة مثبّتة على الصفحات:
     * meta.pagination = {current_page, per_page, total, last_page, from, to}
     */
    public static function paginate(Paginator|AnonymousResourceCollection $paginator, array $meta = [], int $status = 200): JsonResponse
    {
        $source = $paginator instanceof AnonymousResourceCollection ? $paginator->resource : $paginator;

        $pagination = [
            'current_page' => $source->currentPage(),
            'per_page' => $source->perPage(),
            'total' => $source->total(),
            'last_page' => $source->lastPage(),
            'from' => $source->firstItem(),
            'to' => $source->lastItem(),
        ];

        $items = $paginator instanceof AnonymousResourceCollection
            ? $paginator->collection
            : $paginator->items();

        return self::success($items, ['pagination' => $pagination, ...$meta], $status);
    }

    /**
     * ترقيم بمؤشر (cursor): لا COUNT ولا OFFSET، فيبقى ثابتًا مهما كبر الجدول.
     *
     * @param  \Illuminate\Contracts\Pagination\CursorPaginator|AnonymousResourceCollection  $paginator
     */
    public static function cursor($paginator, array $meta = [], int $status = 200): JsonResponse
    {
        $source = $paginator instanceof AnonymousResourceCollection ? $paginator->resource : $paginator;

        $pagination = [
            'per_page' => $source->perPage(),
            'next_cursor' => $source->nextCursor()?->encode(),
            'prev_cursor' => $source->previousCursor()?->encode(),
            'has_more' => $source->hasMorePages(),
        ];

        $items = $paginator instanceof AnonymousResourceCollection
            ? $paginator->collection
            : $paginator->items();

        return self::success($items, ['pagination' => $pagination, ...$meta], $status);
    }

    public static function fromException(\Throwable $e): JsonResponse
    {
        return match (true) {
            $e instanceof ApiException => self::error($e->error, $e->getMessage(), $e->getCode(), $e->details()),
            default => self::error(ErrorCode::INTERNAL_ERROR, 'Internal server error.'),
        };
    }
}
