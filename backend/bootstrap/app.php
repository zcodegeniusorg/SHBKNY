<?php

use App\Http\Middleware\ApiVersion;
use App\Http\Middleware\EnsureIdempotency;
use App\Http\Middleware\SetCurrency;
use App\Http\Middleware\SetLocale;
use App\Support\Api\ApiException;
use App\Support\Api\ApiResponse;
use App\Support\Api\ErrorCode;
use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Exceptions\ThrottleRequestsException;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful;
use Spatie\Permission\Exceptions\UnauthorizedException;
use Spatie\Permission\Middleware\PermissionMiddleware;
use Spatie\Permission\Middleware\RoleMiddleware;
use Spatie\Permission\Middleware\RoleOrPermissionMiddleware;
use Symfony\Component\HttpKernel\Exception\AccessDeniedHttpException;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Symfony\Component\HttpKernel\Exception\MethodNotAllowedHttpException;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
        api: [
            __DIR__.'/../routes/api_v1.php',
            __DIR__.'/../routes/admin.php',
        ],
        apiPrefix: 'api/v1',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->alias([
            'locale' => SetLocale::class,
            'currency' => SetCurrency::class,
            'version' => ApiVersion::class,
            'idempotency' => EnsureIdempotency::class,
            'permission' => PermissionMiddleware::class,
            'role' => RoleMiddleware::class,
            'role_or_permission' => RoleOrPermissionMiddleware::class,
        ]);

        $middleware->api(prepend: [SetLocale::class, SetCurrency::class, ApiVersion::class]);

        if (env('SPA_COOKIE_AUTH') === true || env('SPA_COOKIE_AUTH') === 'true') {
            $middleware->api(prepend: [EnsureFrontendRequestsAreStateful::class]);
        }
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $isApi = fn (Request $request): bool => $request->is('api/*');

        $exceptions->render(function (ApiException $e, Request $request) use ($isApi) {
            if (! $isApi($request)) {
                return null;
            }

            return ApiResponse::error($e->error, $e->getMessage(), $e->getCode(), $e->details());
        });

        $exceptions->render(function (ValidationException $e, Request $request) use ($isApi) {
            if (! $isApi($request)) {
                return null;
            }

            return ApiResponse::error(ErrorCode::VALIDATION_ERROR, 'The given data was invalid.', 422, $e->errors());
        });

        $exceptions->render(function (AuthenticationException $e, Request $request) use ($isApi) {
            if (! $isApi($request)) {
                return null;
            }

            return ApiResponse::error(ErrorCode::UNAUTHENTICATED, 'Unauthenticated.');
        });

        $exceptions->render(function (AuthorizationException|UnauthorizedException $e, Request $request) use ($isApi) {
            if (! $isApi($request)) {
                return null;
            }

            return ApiResponse::error(ErrorCode::FORBIDDEN, 'This action is unauthorized.');
        });

        $exceptions->render(function (AccessDeniedHttpException $e, Request $request) use ($isApi) {
            if (! $isApi($request)) {
                return null;
            }

            return ApiResponse::error(ErrorCode::FORBIDDEN, 'This action is unauthorized.');
        });

        $exceptions->render(function (NotFoundHttpException|MethodNotAllowedHttpException $e, Request $request) use ($isApi) {
            if (! $isApi($request)) {
                return null;
            }

            return ApiResponse::error(
                $e instanceof MethodNotAllowedHttpException ? ErrorCode::METHOD_NOT_ALLOWED : ErrorCode::NOT_FOUND,
                $e instanceof MethodNotAllowedHttpException ? 'Method not allowed.' : 'Resource not found.',
            );
        });

        $exceptions->render(function (ThrottleRequestsException $e, Request $request) use ($isApi) {
            if (! $isApi($request)) {
                return null;
            }

            return ApiResponse::error(ErrorCode::RATE_LIMITED, 'Too many requests.');
        });

        $exceptions->render(function (Throwable $e, Request $request) use ($isApi) {
            if (! $isApi($request)) {
                return null;
            }

            report($e);

            $status = $e instanceof HttpExceptionInterface
                ? $e->getStatusCode()
                : 500;

            return ApiResponse::error(ErrorCode::INTERNAL_ERROR, 'Internal server error.', $status >= 500 ? $status : 500);
        });
    })
    ->create();
