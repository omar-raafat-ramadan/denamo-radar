'use client';

import { useLocale } from '@/i18n/LocaleProvider';

import ar from '../locales/ar.json';
import en from '../locales/en.json';

export type AuthLocale = 'en' | 'ar';
export type AuthMessages = typeof en;

const LOCALES: Record<AuthLocale, AuthMessages> = {
    en,
    ar,
};

export function getAuthMessages(locale: AuthLocale = 'en'): AuthMessages {
    return LOCALES[locale] ?? LOCALES.en;
}

export function interpolate(template: string, values: Record<string, string>): string {
    return Object.entries(values).reduce(
        (result, [key, value]) => result.replaceAll(`{{${key}}}`, value),
        template
    );
}

/** Reactive auth-module i18n bound to the global LocaleProvider. */
export default function useAuthLocale(): {
    locale: AuthLocale;
    t: AuthMessages;
    interpolate: typeof interpolate;
} {
    const { locale } = useLocale();
    const t = getAuthMessages(locale);

    return { locale, t, interpolate };
}
