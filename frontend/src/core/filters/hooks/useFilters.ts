'use client';

import { useCallback, useMemo } from 'react';

import dayjs from 'dayjs';
import { useSearchParams } from 'next/navigation';

import useNavigation from '@/core/navigation/hooks/useNavigation';

import type { FilterSchema } from '../types/FilterSchema';

export type UseFiltersOptions<S extends FilterSchema> = {
    schema: S;
    overrides?: Partial<Record<keyof S, string | string[] | number | number[] | boolean | null | undefined>>;
    namespace?: string;
    clearOnDefault?: boolean;
    autoResetPage?: boolean;
};

type GetDatePickerPropsParams<S extends FilterSchema> = {
    name: keyof S;
    isStartOfDay?: boolean;
    isEndOfDay?: boolean;
};

export type UseFiltersReturn<S extends FilterSchema> = {
    ui: { [K in keyof S]: { key: string; defaultValue: S[K]['defaultValue'] } };
    get: <K extends keyof S>(k: K) => string | null;
    set: <K extends keyof S>(k: K, v: string | null | undefined) => void;
    clear: <K extends keyof S>(k: K) => void;
    resetAll: () => void;
    resetPage: () => void;
    pageKey: string | null;
    isDirty: boolean;
    dirtyKeys: string[];
    hasFilters: boolean;
    toApiParams: () => Record<string, unknown>;
    buildQueries: () => {
        uiParams: Record<keyof S, string | null>;
        apiParams: Record<string, unknown>;
    };
    getSelectorProps: <T extends { id: string | number | boolean; title: string }>(
        name: keyof S,
        items: T[]
    ) => {
        name: string;
        pageKey: string | null;
        items: T[];
        value: T | null;
        onChange: (v: T | null) => void;
    };
    getDatePickerProps: (params: GetDatePickerPropsParams<S>) => {
        name: string;
        pageKey: string | null;
        value: Date | undefined;
        onChange: (v: Date | null) => void;
    };
    getMulti: <K extends keyof S>(k: K) => Array<string | number>;
    setMulti: <K extends keyof S>(k: K, values: Array<string | number>) => void;
    getMultiSelectorProps: <T extends { id: string | number; title: string }>(
        name: keyof S,
        items: T[]
    ) => {
        name: string;
        pageKey: string | null;
        items: T[];
        value: Array<string | number>;
        onChange: (values: Array<string | number>) => void;
    };
};

/**
 * URL-driven filter helper (namespace-safe).
 * Adapted from Gear without next-intl coupling.
 */
export default function useFilters<S extends FilterSchema>({
    schema,
    overrides,
    namespace,
    clearOnDefault = true,
    autoResetPage = true,
}: UseFiltersOptions<S>): UseFiltersReturn<S> {
    const { updateQueryParams } = useNavigation();
    const searchParams = useSearchParams();

    function addNamespace(key: string): string {
        return namespace ? `${namespace}_${key}` : key;
    }

    const ui = useMemo(
        () =>
            Object.fromEntries(
                Object.entries(schema).map(([name, entry]) => [name, { key: addNamespace(entry.key), defaultValue: entry.defaultValue }])
            ) as UseFiltersReturn<S>['ui'],
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [schema, namespace]
    );

    const pageEntry = Object.entries(schema).find(([, entry]) => entry.key === 'page' || entry.key.endsWith('_page'));
    const pageKey = pageEntry ? addNamespace(pageEntry[1].key) : null;

    const get = useCallback(
        <K extends keyof S>(k: K): string | null => {
            const entry = schema[k];
            if (!entry) return null;

            if (overrides && k in overrides && overrides[k] !== undefined) {
                const override = overrides[k];
                if (Array.isArray(override)) return override.join(',');
                if (override == null) return null;
                return String(override);
            }

            const namespacedKey = addNamespace(entry.key);
            return searchParams.get(namespacedKey) ?? (entry.defaultValue != null ? String(entry.defaultValue) : null);
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [schema, overrides, searchParams, namespace]
    );

    const set = useCallback(
        <K extends keyof S>(k: K, v: string | null | undefined): void => {
            const entry = schema[k];
            if (!entry) return;

            const namespacedKey = addNamespace(entry.key);
            const next: Record<string, string> = Object.fromEntries(searchParams.entries());

            const defaultValue = entry.defaultValue != null ? String(entry.defaultValue) : null;
            if (v == null || v === '' || (clearOnDefault && v === defaultValue)) {
                delete next[namespacedKey];
            } else {
                next[namespacedKey] = v;
            }

            if (autoResetPage && pageKey && namespacedKey !== pageKey) {
                delete next[pageKey];
            }

            updateQueryParams(next);
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [schema, searchParams, updateQueryParams, clearOnDefault, autoResetPage, pageKey, namespace]
    );

    const clear = useCallback(
        <K extends keyof S>(k: K): void => {
            set(k, null);
        },
        [set]
    );

    const resetAll = useCallback(() => {
        const next: Record<string, string> = Object.fromEntries(searchParams.entries());
        Object.values(ui).forEach((entry) => {
            delete next[entry.key];
        });
        updateQueryParams(next);
    }, [searchParams, ui, updateQueryParams]);

    const resetPage = useCallback(() => {
        if (!pageKey) return;
        const next: Record<string, string> = Object.fromEntries(searchParams.entries());
        delete next[pageKey];
        updateQueryParams(next);
    }, [pageKey, searchParams, updateQueryParams]);

    const dirtyKeys = useMemo(() => {
        return Object.keys(schema).filter((name) => {
            const entry = schema[name];
            const current = searchParams.get(addNamespace(entry.key));
            const defaultValue = entry.defaultValue != null ? String(entry.defaultValue) : null;
            return current != null && current !== defaultValue;
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [schema, searchParams, namespace]);

    const toApiParams = useCallback(() => {
        const params: Record<string, unknown> = {};
        Object.keys(schema).forEach((name) => {
            const value = get(name as keyof S);
            if (value != null && value !== '') {
                params[schema[name].apiKey] = value;
            }
        });
        return params;
    }, [get, schema]);

    const buildQueries = useCallback(() => {
        const uiParams = Object.fromEntries(Object.keys(schema).map((name) => [name, get(name as keyof S)])) as Record<
            keyof S,
            string | null
        >;
        return { uiParams, apiParams: toApiParams() };
    }, [get, schema, toApiParams]);

    const getMulti = useCallback(
        <K extends keyof S>(k: K): Array<string | number> => {
            const raw = get(k);
            if (!raw) return [];
            return raw.split(',').filter(Boolean);
        },
        [get]
    );

    const setMulti = useCallback(
        <K extends keyof S>(k: K, values: Array<string | number>): void => {
            set(k, values.length ? values.join(',') : null);
        },
        [set]
    );

    return {
        ui,
        get,
        set,
        clear,
        resetAll,
        resetPage,
        pageKey,
        isDirty: dirtyKeys.length > 0,
        dirtyKeys,
        hasFilters: dirtyKeys.length > 0,
        toApiParams,
        buildQueries,
        getSelectorProps: <T extends { id: string | number | boolean; title: string }>(name: keyof S, items: T[]) => {
            const raw = get(name);
            const value = items.find((item) => String(item.id) === raw) ?? null;
            return {
                name: String(name),
                pageKey,
                items,
                value,
                onChange: (v: T | null): void => {
                    set(name, v == null ? null : String(v.id));
                },
            };
        },
        getDatePickerProps: ({ name, isStartOfDay, isEndOfDay }: GetDatePickerPropsParams<S>) => {
            const raw = get(name);
            const value = raw ? dayjs(raw).toDate() : undefined;
            return {
                name: String(name),
                pageKey,
                value,
                onChange: (v: Date | null): void => {
                    if (!v) {
                        set(name, null);
                        return;
                    }
                    let next = dayjs(v);
                    if (isStartOfDay) next = next.startOf('day');
                    if (isEndOfDay) next = next.endOf('day');
                    set(name, next.toISOString());
                },
            };
        },
        getMulti,
        setMulti,
        getMultiSelectorProps: <T extends { id: string | number; title: string }>(name: keyof S, items: T[]) => {
            const selected = new Set(getMulti(name).map(String));
            return {
                name: String(name),
                pageKey,
                items,
                value: items.filter((item) => selected.has(String(item.id))).map((item) => item.id),
                onChange: (values: Array<string | number>): void => {
                    setMulti(name, values);
                },
            };
        },
    };
}
