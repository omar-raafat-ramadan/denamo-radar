'use client';

import { useMemo } from 'react';

import ar from '../locales/ar.json';
import en from '../locales/en.json';

export type AuthLocale = 'en' | 'ar';
export type AuthMessages = typeof en;

const LOCALES: Record<AuthLocale, AuthMessages> = {
    en,
    ar,
};

function resolveLocale(): AuthLocale {
    if (typeof document === 'undefined') return 'en';
    const lang = document.documentElement.lang?.toLowerCase();
    if (lang?.startsWith('ar')) return 'ar';
    return 'en';
}

export function getAuthMessages(locale: AuthLocale = 'en'): AuthMessages {
    return LOCALES[locale] ?? LOCALES.en;
}

export function interpolate(template: string, values: Record<string, string>): string {
    return Object.entries(values).reduce(
        (result, [key, value]) => result.replaceAll(`{{${key}}}`, value),
        template
    );
}

/** Lightweight auth-module i18n until a global localization framework is introduced. */
export default function useAuthLocale(): {
    locale: AuthLocale;
    t: AuthMessages;
    interpolate: typeof interpolate;
} {
    const locale = useMemo(() => resolveLocale(), []);
    const t = useMemo(() => getAuthMessages(locale), [locale]);

    return { locale, t, interpolate };
}
