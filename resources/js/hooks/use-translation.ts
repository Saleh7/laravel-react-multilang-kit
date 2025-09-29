import type { Direction, LocaleCode, PagePropsWithLocale } from '@/types/i18n';
import { usePage } from '@inertiajs/react';
import { useCallback, useEffect, useMemo } from 'react';

/**
 * Custom translation hook for React components
 * Works with the existing DirectionProvider from Radix UI
 */
export function useTranslation() {
    const { locale } = usePage<PagePropsWithLocale>().props;

    // Update HTML attributes when locale changes (for dynamic changes)
    useEffect(() => {
        if (locale?.dir) {
            document.documentElement.dir = locale.dir;
        }
        if (locale?.current) {
            document.documentElement.lang = locale.current;
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [locale?.dir, locale?.current]);

    /**
     * Get a translation by key with dot notation support
     * @param key - Translation key (e.g., 'common.welcome' or 'auth.login_title')
     * @param replacements - Object with values to replace in the translation
     * @returns Translated string or the key if not found
     */
    const t = useCallback(
        (
            key: string,
            replacements?: Record<string, string | number>,
        ): string => {
            // Split the key by dots to navigate nested objects
            const keys = key.split('.');
            let value: unknown = locale?.translations;

            // Navigate through nested objects
            for (const k of keys) {
                if (value && typeof value === 'object' && k in value) {
                    value = (value as Record<string, unknown>)[k];
                } else {
                    // Try fallback translations
                    value = locale.fallback;
                    for (const fallbackKey of keys) {
                        if (
                            value &&
                            typeof value === 'object' &&
                            fallbackKey in value
                        ) {
                            value = (value as Record<string, unknown>)[
                                fallbackKey
                            ];
                        } else {
                            // Return the key if translation not found
                            return key;
                        }
                    }
                    break;
                }
            }

            // If we found a valid string translation
            if (typeof value === 'string') {
                // Replace placeholders if replacements provided
                if (replacements) {
                    let result = value;
                    Object.entries(replacements).forEach(
                        ([placeholder, replacement]) => {
                            result = result.replace(
                                new RegExp(`:${placeholder}`, 'g'),
                                String(replacement),
                            );
                        },
                    );
                    return result;
                }
                return value;
            }

            // Return the key if no valid translation found
            return key;
        },
        [locale?.translations, locale?.fallback],
    );

    /**
     * Get nested translation object (for complex structures)
     */
    const tObject = useCallback(
        (key: string): Record<string, unknown> | null => {
            const keys = key.split('.');
            let value: unknown = locale?.translations;

            for (const k of keys) {
                if (value && typeof value === 'object' && k in value) {
                    value = (value as Record<string, unknown>)[k];
                } else {
                    return null;
                }
            }

            return typeof value === 'object'
                ? (value as Record<string, unknown>)
                : null;
        },
        [locale?.translations],
    );

    /**
     * Check if a translation key exists
     */
    const hasTranslation = useCallback(
        (key: string): boolean => {
            const keys = key.split('.');
            let value: unknown = locale?.translations;

            for (const k of keys) {
                if (value && typeof value === 'object' && k in value) {
                    value = (value as Record<string, unknown>)[k];
                } else {
                    return false;
                }
            }

            return true;
        },
        [locale?.translations],
    );

    // Memoize computed values
    const memoizedValues = useMemo(
        () => ({
            currentLocale: locale?.current as LocaleCode,
            availableLocales: locale?.available,
            isRTL: locale?.dir === 'rtl',
            dir: locale?.dir as Direction,
        }),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [locale?.current, locale?.available, locale?.dir],
    );

    return {
        t,
        tObject,
        hasTranslation,
        ...memoizedValues,
        locale,
    };
}
