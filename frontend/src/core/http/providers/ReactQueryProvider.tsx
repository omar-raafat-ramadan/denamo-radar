'use client';

import type { JSX, ReactNode } from 'react';

import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

import { env } from '@/core/env';
import { queryClient } from '@/core/http/config';

type ReactQueryProviderProps = {
    children: ReactNode;
};

export default function ReactQueryProvider({ children }: ReactQueryProviderProps): JSX.Element {
    return (
        <QueryClientProvider client={queryClient}>
            {children}
            {env.isDev ? <ReactQueryDevtools initialIsOpen={false} /> : null}
        </QueryClientProvider>
    );
}
