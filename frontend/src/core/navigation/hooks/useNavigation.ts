'use client';

import { useCallback, useMemo } from 'react';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

type PushOptions = {
    scroll?: boolean;
    query?: Record<string, string>;
    useSameQueryParams?: boolean;
};

type UseNavigationReturn = {
    push: (href: string, options?: PushOptions) => void;
    replace: (href: string, options?: PushOptions) => void;
    updateQueryParams: (query: Record<string, string>) => void;
    refresh: () => void;
    prefetch: (href: string) => void;
    back: () => void;
    forward: () => void;
    pathname: string;
    searchParams: URLSearchParams;
    queryParams: Record<string, string>;
    isActiveURL: (href: string) => boolean;
};

/** Locale-free navigation wrapper around Next.js App Router. */
export default function useNavigation(): UseNavigationReturn {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const searchParamsString = searchParams.toString();

    const buildHref = useCallback(
        (href: string, { query, useSameQueryParams = false }: PushOptions = {}): string => {
            if (!query && !useSameQueryParams) return href;

            const params = new URLSearchParams(useSameQueryParams ? searchParamsString : undefined);
            if (query) {
                Object.entries(query).forEach(([key, value]) => {
                    if (value === '' || value == null) params.delete(key);
                    else params.set(key, value);
                });
            }

            const queryString = params.toString();
            return queryString ? `${href}?${queryString}` : href;
        },
        [searchParamsString]
    );

    const push = useCallback(
        (href: string, options: PushOptions = {}): void => {
            router.push(buildHref(href, options), { scroll: options.scroll ?? true });
        },
        [buildHref, router]
    );

    const replace = useCallback(
        (href: string, options: PushOptions = {}): void => {
            router.replace(buildHref(href, options), { scroll: options.scroll ?? true });
        },
        [buildHref, router]
    );

    const updateQueryParams = useCallback(
        (query: Record<string, string>): void => {
            const params = new URLSearchParams(searchParamsString);
            Object.entries(query).forEach(([key, value]) => {
                if (value === '' || value == null) params.delete(key);
                else params.set(key, value);
            });
            const queryString = params.toString();
            router.replace(queryString ? `${pathname}?${queryString}` : pathname);
        },
        [pathname, router, searchParamsString]
    );

    const refresh = useCallback((): void => router.refresh(), [router]);
    const prefetch = useCallback((href: string): void => router.prefetch(href), [router]);
    const back = useCallback((): void => router.back(), [router]);
    const forward = useCallback((): void => router.forward(), [router]);
    const isActiveURL = useCallback(
        (href: string): boolean => pathname === href || pathname.startsWith(`${href}/`),
        [pathname]
    );

    const queryParams = useMemo(
        () => Object.fromEntries(new URLSearchParams(searchParamsString).entries()),
        [searchParamsString]
    );

    return useMemo(
        () => ({
            push,
            replace,
            updateQueryParams,
            refresh,
            prefetch,
            back,
            forward,
            pathname,
            searchParams,
            queryParams,
            isActiveURL,
        }),
        [
            back,
            forward,
            isActiveURL,
            pathname,
            prefetch,
            push,
            queryParams,
            refresh,
            replace,
            searchParams,
            updateQueryParams,
        ]
    );
}
