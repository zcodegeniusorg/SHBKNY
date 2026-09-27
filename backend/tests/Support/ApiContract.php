<?php

namespace Tests\Support;

use Illuminate\Http\Request;
use Illuminate\Testing\TestResponse;
use League\OpenAPIValidation\PSR7\Exception\ValidationFailed;
use League\OpenAPIValidation\PSR7\OperationAddress;
use League\OpenAPIValidation\PSR7\ValidatorBuilder;
use Symfony\Bridge\PsrHttpMessage\Factory\PsrHttpFactory;

final class ApiContract
{
    private static mixed $validator = null;

    public static function assertValid(TestResponse $response): void
    {
        self::validate($response);
        test()->addToAssertionCount(1);
    }

    public static function assertViolated(TestResponse $response): void
    {
        try {
            self::validate($response);
        } catch (ApiContractViolation) {
            return;
        }

        throw new ApiContractViolation('Expected the response to violate the OpenAPI schema, but it passed.');
    }

    private static function locateSpec(): string
    {
        // المصدر الوحيد المعتمد هو جذر المستودع، وهو الملف الذي يكتبه `composer docs:generate`.
        foreach ([dirname(base_path()).'/docs/openapi/openapi.yaml', base_path('docs/openapi/openapi.yaml')] as $spec) {
            if (file_exists($spec)) {
                return $spec;
            }
        }

        throw new ApiContractViolation('OpenAPI spec not found. Run `composer docs:generate` first.');
    }

    private static function validate(TestResponse $response): void
    {
        $spec = self::locateSpec();

        self::$validator ??= (new ValidatorBuilder)
            ->fromYamlFile($spec)
            ->getResponseValidator();

        $factory = new PsrHttpFactory;

        $psr7Response = $factory->createResponse($response->baseResponse);

        $request = app(Request::class);
        $path = '/'.ltrim($request->path(), '/');
        $method = strtolower($request->method());

        try {
            self::$validator->validate(new OperationAddress($path, $method), $psr7Response);
        } catch (ValidationFailed $e) {
            $chain = [];
            $cursor = $e;

            while ($cursor !== null) {
                $crumb = method_exists($cursor, 'dataBreadCrumb') ? $cursor->dataBreadCrumb() : null;
                $path = $crumb !== null && method_exists($crumb, 'buildChain')
                    ? implode('.', $crumb->buildChain())
                    : '';
                $chain[] = sprintf('[%s] %s', $path, $cursor->getMessage());
                $cursor = $cursor->getPrevious();
            }

            throw new ApiContractViolation('OpenAPI contract violated: '.implode(' -> ', array_reverse($chain)));
        }
    }
}
