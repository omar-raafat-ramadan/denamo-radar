'use client';

import type { JSX, ReactNode } from 'react';

import NextTopLoader from 'nextjs-toploader';
import { NuqsAdapter } from 'nuqs/adapters/next/app';

import Toaster from '@/components/ui/Toaster';
import { appConfig } from '@/config/appConfig';
import ReactQueryProvider from '@/core/http/providers/ReactQueryProvider';
import { LocaleProvider } from '@/i18n/LocaleProvider';

import AuthProvider from './AuthProvider';
import { ThemeProvider } from './ThemeProvider';

type AppProvidersProps = {
    children: ReactNode;
};

export default function AppProviders({ children }: AppProvidersProps): JSX.Element {
    return (
        <NuqsAdapter>
            <LocaleProvider>
                <ThemeProvider>
                    <Toaster position="top-right" />
                    <ReactQueryProvider>
                        <AuthProvider>
                            <NextTopLoader color={appConfig.appearance.accentColor} showSpinner={false} height={2} />
                            {children}
                        </AuthProvider>
                    </ReactQueryProvider>
                </ThemeProvider>
            </LocaleProvider>
        </NuqsAdapter>
    );
}
