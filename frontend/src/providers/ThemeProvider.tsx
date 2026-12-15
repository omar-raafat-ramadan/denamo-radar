'use client';

import type { JSX, ReactNode } from 'react';

import { ThemeProvider as NextThemesProvider } from 'next-themes';

import { appConfig } from '@/config/appConfig';

type ThemeProviderProps = {
    children: ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps): JSX.Element {
    return (
        <NextThemesProvider
            attribute="class"
            defaultTheme={appConfig.appearance.defaultTheme}
            enableSystem
            disableTransitionOnChange
        >
            {children}
        </NextThemesProvider>
    );
}
