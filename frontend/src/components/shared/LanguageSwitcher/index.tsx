'use client';

import type { JSX } from 'react';

import { Globe } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { cn } from '@/components/utils';
import { useLocale } from '@/i18n/LocaleProvider';

type LanguageSwitcherProps = {
    className?: string;
    variant?: 'ghost' | 'outline';
};

export function LanguageSwitcher({ className, variant = 'outline' }: LanguageSwitcherProps): JSX.Element {
    const { locale, toggleLocale, t } = useLocale();

    return (
        <Button
            type="button"
            variant={variant}
            size="sm"
            onClick={toggleLocale}
            aria-label={t.common.language}
            data-testid="language_switcher_button"
            className={cn('h-8 gap-1.5 px-2.5 text-xs font-medium', className)}
        >
            <Globe className="size-3.5" aria-hidden />
            <span>{locale === 'en' ? 'العربية' : 'English'}</span>
        </Button>
    );
}

export default LanguageSwitcher;
