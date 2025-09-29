<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use Carbon\Carbon;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\Cookie;
use Symfony\Component\HttpFoundation\Response;

class SetLocale
{
    public const SUPPORTED_LOCALES = ['en', 'ar'];
    public const DEFAULT_LOCALE = 'en';
    public const COOKIE_NAME = 'locale';
    public const COOKIE_DURATION = 43200; // 30 days in minutes

    public function handle(Request $request, Closure $next): Response
    {
        $locale = $this->determineLocale($request);

        App::setLocale($locale);

        // Set Carbon locale
        if (class_exists(Carbon::class)) {
            Carbon::setLocale($locale);
        }

        $response = $next($request);

        // Store locale in cookie for persistence
        if (!$request->hasCookie(self::COOKIE_NAME) || $request->cookie(self::COOKIE_NAME) !== $locale) {
            Cookie::queue(self::COOKIE_NAME, $locale, self::COOKIE_DURATION);
        }

        return $response;
    }

    protected function determineLocale(Request $request): string
    {
        // Priority 1: Check explicit locale change request
        if ($request->has('locale') && in_array($request->get('locale'), self::SUPPORTED_LOCALES)) {
            $locale = $request->get('locale');
            session(['locale' => $locale]);

            return $locale;
        }

        // Priority 2: Check session
        if (session()->has('locale') && in_array(session('locale'), self::SUPPORTED_LOCALES)) {
            return session('locale');
        }

        // Priority 3: Check cookie
        if ($request->hasCookie(self::COOKIE_NAME) && in_array($request->cookie(self::COOKIE_NAME), self::SUPPORTED_LOCALES)) {
            $locale = $request->cookie(self::COOKIE_NAME);
            session(['locale' => $locale]);

            return $locale;
        }

        // Priority 4: Check browser preference
        $browserLocale = $this->detectBrowserLocale($request);
        if ($browserLocale && in_array($browserLocale, self::SUPPORTED_LOCALES)) {
            session(['locale' => $browserLocale]);

            return $browserLocale;
        }

        // Priority 5: Default locale
        $defaultLocale = config('app.locale', self::DEFAULT_LOCALE);
        session(['locale' => $defaultLocale]);

        return $defaultLocale;
    }

    protected function detectBrowserLocale(Request $request): ?string
    {
        $acceptLanguage = $request->header('Accept-Language');

        if (!$acceptLanguage) {
            return null;
        }

        // Parse Accept-Language header
        preg_match_all('/([a-z]{1,8}(-[a-z]{1,8})?)\s*(;\s*q\s*=\s*(1|0\.[0-9]+))?/i', $acceptLanguage, $matches);

        if (count($matches[1]) !== 0) {
            $languages = array_combine($matches[1], $matches[4]);

            foreach ($languages as $lang => $priority) {
                $languages[$lang] = $priority ?: 1.0;
            }

            arsort($languages, SORT_NUMERIC);

            foreach (array_keys($languages) as $lang) {
                $lang = strtolower(substr($lang, 0, 2));
                if (in_array($lang, self::SUPPORTED_LOCALES)) {
                    return $lang;
                }
            }
        }

        return null;
    }
}
