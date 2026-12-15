'use client';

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

    function buildHref(href: string, { query, useSameQueryParams = false }: PushOptions = {}): string {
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
    }

    function push(href: string, options: PushOptions = {}): void {
        router.push(buildHref(href, options), { scroll: options.scroll ?? true });
    }

    function replace(href: string, options: PushOptions = {}): void {
        router.replace(buildHref(href, options), { scroll: options.scroll ?? true });
    }

    function updateQueryParams(query: Record<string, string>): void {
        const params = new URLSearchParams(searchParamsString);
        Object.entries(query).forEach(([key, value]) => {
            if (value === '' || value == null) params.delete(key);
            else params.set(key, value);
        });
        const queryString = params.toString();
        router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
    }

    function refresh(): void {
        router.refresh();
    }
    function prefetch(href: string): void {
        router.prefetch(href);
    }
    function back(): void {
        router.back();
    }
    function forward(): void {
        router.forward();
    }
    function isActiveURL(href: string): boolean {
        return pathname === href || pathname.startsWith(`${href}/`);
    }

    const queryParams = Object.fromEntries(new URLSearchParams(searchParamsString).entries());

    return {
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
    };
}
