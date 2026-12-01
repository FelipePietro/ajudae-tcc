<?php

namespace Tests\Feature;

use App\Http\Controllers\SessionAccountController;
use Illuminate\Contracts\Console\Kernel;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Bootstrap\LoadConfiguration;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\URL;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class HttpsUrlGenerationTest extends TestCase
{
    private const HOST = 'ajudae.example.test';

    private string $environment = 'production';

    private string $appScheme = 'https';

    public function createApplication(): Application
    {
        $app = require dirname(__DIR__, 2).'/bootstrap/app.php';

        $app->afterBootstrapping(LoadConfiguration::class, function (Application $app): void {
            $app->detectEnvironment(fn () => $this->environment);
            $app['config']->set([
                'app.env' => $this->environment,
                'app.url' => $this->appScheme.'://'.self::HOST,
                'identity.enabled' => true,
                'identity.demo' => false,
                'trustedproxy.proxies' => null,
                'session.driver' => 'file',
                'cache.default' => 'array',
            ]);
        });

        $app->make(Kernel::class)->bootstrap();

        return $app;
    }

    #[DataProvider('schemes')]
    public function test_url_helpers_use_the_configured_production_scheme(string $environment, string $appScheme, string $expected): void
    {
        $this->environment = $environment;
        $this->appScheme = $appScheme;
        $this->refreshApplication();

        Route::get('/url-probe', static fn (Request $request) => [
            'requestScheme' => $request->getScheme(),
            'asset' => asset('example.css'),
            'url' => url('/feed'),
            'route' => route('login'),
            'action' => action([SessionAccountController::class, 'loginForm']),
            'document' => route('identity.documents.download', ['documento' => 1]),
            'certificate' => route('certificados.verificar'),
        ]);

        $origin = $expected.'://'.self::HOST;

        $this->withHeaders(['X-Forwarded-Proto' => 'https', 'X-Forwarded-Host' => 'other.example.test'])
            ->get('http://'.self::HOST.'/url-probe')
            ->assertOk()
            ->assertExactJson([
                'requestScheme' => 'http',
                'asset' => $origin.'/example.css',
                'url' => $origin.'/feed',
                'route' => $origin.'/login',
                'action' => $origin.'/login',
                'document' => $origin.'/conta/documentos/1/download',
                'certificate' => $origin.'/certificados/verificar',
            ]);
    }

    public static function schemes(): array
    {
        return [
            'TLS at the production edge' => ['production', 'https', 'https'],
            'production with HTTP configured' => ['production', 'http', 'http'],
            'local with HTTPS configured' => ['local', 'https', 'http'],
            'testing with HTTPS configured' => ['testing', 'https', 'http'],
        ];
    }

    public function test_integrated_login_and_redirects_use_https_without_disabling_csrf(): void
    {
        $hasBuild = is_file(public_path('build/manifest.json'));

        if (! $hasBuild) {
            $this->withoutVite();
        }

        $login = 'https://'.self::HOST.'/login';
        $response = $this->get('http://'.self::HOST.'/login')->assertOk();
        $html = $response->getContent();
        $this->assertTrue(str_contains($html, 'action="'.$login.'"'), 'The login form must use HTTPS.');

        if ($hasBuild) {
            $this->assertTrue(str_contains($html, 'https://'.self::HOST.'/build/assets/'), 'Vite assets must use HTTPS.');
            $this->assertFalse(str_contains($html, 'http://'.self::HOST.'/build/assets/'), 'Vite assets must avoid HTTP URLs.');
        }

        $cookie = collect($response->headers->getCookies())->first(fn ($cookie) => $cookie->getName() === config('session.cookie'));
        $this->assertNotNull($cookie);
        $this->assertTrue($cookie->isSecure());
        $this->assertTrue($cookie->isHttpOnly());
        $this->assertSame('lax', $cookie->getSameSite());
        $this->assertSame('', $cookie->getDomain() ?? '');

        $this->get('http://'.self::HOST.'/conta')->assertRedirect($login);
        $this->get('http://'.self::HOST.'/conta/documentos/1/download')->assertRedirect($login);
        $this->post('http://'.self::HOST.'/login', ['_token' => 'invalid'])->assertStatus(419);
    }

    public function test_signed_urls_keep_their_existing_scheme_and_expiry_validation(): void
    {
        Route::get('/signature/relative', static fn () => response()->noContent())
            ->name('signature.relative')->middleware('signed:relative');
        Route::get('/signature/absolute', static fn () => response()->noContent())
            ->name('signature.absolute')->middleware('signed');
        Route::getRoutes()->refreshNameLookups();

        $this->freezeTime();
        $this->get('http://'.self::HOST.'/up')->assertOk();

        $relative = 'http://'.self::HOST.URL::temporarySignedRoute('signature.relative', now()->addMinute(), absolute: false);
        $absolute = URL::temporarySignedRoute('signature.absolute', now()->addMinute());

        $this->get($relative)->assertNoContent();
        $this->get($relative.'&extra=1')->assertForbidden();
        $this->get($absolute)->assertNoContent();
        $this->get(str_replace('https://', 'http://', $absolute))->assertForbidden();

        $this->travel(2)->minutes();
        $this->get($relative)->assertForbidden();
        $this->get($absolute)->assertForbidden();
    }
}
