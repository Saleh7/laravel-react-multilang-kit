<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use Illuminate\Foundation\Inspiring;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\File;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        [$message, $author] = str(Inspiring::quotes()->random())->explode('-');

        $locale = App::getLocale();
        $fallbackLocale = config('app.fallback_locale', 'en');

        // Load translations for current locale
        $translations = $this->loadTranslations($locale);

        // Load fallback translations if different from current locale
        $fallbackTranslations = $locale !== $fallbackLocale
            ? $this->loadTranslations($fallbackLocale)
            : [];

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'quote' => ['message' => trim((string) $message), 'author' => trim((string) $author)],
            'auth' => [
                'user' => $request->user(),
            ],
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
            'locale' => [
                'current' => $locale,
                'available' => [
                    'en' => ['name' => 'English', 'native' => 'English', 'flag' => '🇬🇧', 'dir' => 'ltr'],
                    'ar' => ['name' => 'Arabic', 'native' => 'العربية', 'flag' => '🇸🇦', 'dir' => 'rtl'],
                ],
                'dir' => $locale === 'ar' ? 'rtl' : 'ltr',
                'translations' => $translations,
                'fallback' => $fallbackTranslations,
            ],
        ];
    }

    /**
     * Load translations for a given locale with caching.
     */
    protected function loadTranslations(string $locale): array
    {
        // Cache translations in memory for the request duration
        static $cache = [];

        if (isset($cache[$locale])) {
            return $cache[$locale];
        }

        $path = base_path("lang/{$locale}.json");

        if (File::exists($path)) {
            $cache[$locale] = json_decode(File::get($path), true) ?? [];

            return $cache[$locale];
        }

        $cache[$locale] = [];

        return [];
    }
}
