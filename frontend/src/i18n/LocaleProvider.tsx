'use client';

import type { JSX, ReactNode } from 'react';
import { createContext, useContext, useEffect, useSyncExternalStore } from 'react';

import dayjs from 'dayjs';
import 'dayjs/locale/ar';

import { arMessages } from './messages/ar';
import type { AppMessages } from './messages/en';
import { enMessages } from './messages/en';

export type AppLocale = 'en' | 'ar';

const LOCALE_STORAGE_KEY = 'denamo_radar_locale';
const LOCALE_CHANGE_EVENT = 'denamo-radar-locale-change';

const MESSAGES: Record<AppLocale, AppMessages> = {
    en: enMessages,
    ar: arMessages,
};

export function getStoredLocale(): AppLocale {
    if (typeof window === 'undefined') return 'en';
    try {
        const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
        if (stored === 'ar' || stored === 'en') return stored;
    } catch {
        // ignore storage access issues
    }
    const docLang = document.documentElement.lang?.toLowerCase();
    return docLang?.startsWith('ar') ? 'ar' : 'en';
}

function subscribeLocale(onStoreChange: () => void): () => void {
    if (typeof window === 'undefined') return () => undefined;
    window.addEventListener('storage', onStoreChange);
    window.addEventListener(LOCALE_CHANGE_EVENT, onStoreChange);
    return () => {
        window.removeEventListener('storage', onStoreChange);
        window.removeEventListener(LOCALE_CHANGE_EVENT, onStoreChange);
    };
}

function getServerLocaleSnapshot(): AppLocale {
    return 'en';
}

function writeStoredLocale(next: AppLocale): void {
    if (typeof window === 'undefined') return;
    try {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
        // ignore storage errors
    }
    window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
}

type LocaleContextValue = {
    locale: AppLocale;
    dir: 'ltr' | 'rtl';
    isRtl: boolean;
    t: AppMessages;
    setLocale: (locale: AppLocale) => void;
    toggleLocale: () => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }): JSX.Element {
    const locale = useSyncExternalStore(subscribeLocale, getStoredLocale, getServerLocaleSnapshot);

    useEffect(() => {
        if (typeof document === 'undefined') return;
        const dir = locale === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = locale;
        document.documentElement.dir = dir;
        dayjs.locale(locale === 'ar' ? 'ar' : 'en');
    }, [locale]);

    function setLocale(next: AppLocale): void {
        writeStoredLocale(next);
    }

    function toggleLocale(): void {
        writeStoredLocale(getStoredLocale() === 'en' ? 'ar' : 'en');
    }

    dayjs.locale(locale === 'ar' ? 'ar' : 'en');

    const value: LocaleContextValue = {
        locale,
        dir: locale === 'ar' ? 'rtl' : 'ltr',
        isRtl: locale === 'ar',
        t: MESSAGES[locale],
        setLocale,
        toggleLocale,
    };

    return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
    const ctx = useContext(LocaleContext);
    if (!ctx) {
        return {
            locale: 'en',
            dir: 'ltr',
            isRtl: false,
            t: enMessages,
            setLocale: () => undefined,
            toggleLocale: () => undefined,
        };
    }
    return ctx;
}
