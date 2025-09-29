import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useTranslation } from '@/hooks/use-translation';
import { cn } from '@/lib/utils';
import type { LocaleCode } from '@/types/i18n';
import { router } from '@inertiajs/react';
import { Globe } from 'lucide-react';
import { memo, useCallback } from 'react';

interface LanguageSwitcherProps {
    className?: string;
    variant?: 'default' | 'compact';
}

/**
 * Language switcher dropdown component
 * Memoized for performance optimization
 */
export const LanguageSwitcher = memo(function LanguageSwitcher({
    className,
    variant = 'default',
}: LanguageSwitcherProps) {
    const { t, currentLocale, availableLocales } = useTranslation();

    const handleLocaleChange = useCallback(
        (locale: LocaleCode) => {
            if (locale === currentLocale) return; // Skip if same locale

            router.visit(window.location.pathname, {
                data: { locale },
                preserveState: true,
                preserveScroll: true,
                only: ['locale'], // Only reload locale data
            });
        },
        [currentLocale],
    );

    const currentLocaleData = availableLocales?.[currentLocale];

    if (!currentLocaleData || !availableLocales) {
        return null;
    }

    // Compact variant for mobile or tight spaces
    if (variant === 'compact') {
        return (
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button
                        variant="ghost"
                        size="icon"
                        className={cn('size-8', className)}
                        aria-label={t('language.change')}
                    >
                        <span className="text-lg">
                            {currentLocaleData.flag}
                        </span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="min-w-[10rem]">
                    {Object.entries(availableLocales).map(([locale, data]) => (
                        <DropdownMenuItem
                            key={locale}
                            onClick={() =>
                                handleLocaleChange(locale as LocaleCode)
                            }
                            className={cn(
                                'cursor-pointer gap-2',
                                currentLocale === locale && 'bg-accent',
                            )}
                            disabled={currentLocale === locale}
                        >
                            <span className="text-lg">{data.flag}</span>
                            <span>{data.native}</span>
                            {currentLocale === locale && (
                                <span className="ms-auto text-xs">✓</span>
                            )}
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
        );
    }

    // Default variant with full button
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="outline"
                    size="sm"
                    className={cn('gap-2', className)}
                    aria-label="Change language"
                >
                    <Globe className="size-4" />
                    <span className="hidden sm:inline-block">
                        {currentLocaleData.flag} {currentLocaleData.native}
                    </span>
                    <span className="sm:hidden">{currentLocaleData.flag}</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
                {Object.entries(availableLocales).map(([locale, data]) => (
                    <DropdownMenuItem
                        key={locale}
                        onClick={() => handleLocaleChange(locale as LocaleCode)}
                        className={cn(
                            'cursor-pointer gap-2',
                            currentLocale === locale && 'bg-accent',
                        )}
                        disabled={currentLocale === locale}
                    >
                        <span className="text-lg">{data.flag}</span>
                        <div className="flex flex-col">
                            <span className="font-medium">{data.native}</span>
                            <span className="text-xs text-muted-foreground">
                                {data.name}
                            </span>
                        </div>
                        {currentLocale === locale && (
                            <span className="ms-auto text-xs">✓</span>
                        )}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
});

/**
 * Compact language switcher - alias for convenience
 */
export const LanguageSwitcherCompact = memo(function LanguageSwitcherCompact({
    className,
}: Omit<LanguageSwitcherProps, 'variant'>) {
    return <LanguageSwitcher className={className} variant="compact" />;
});
