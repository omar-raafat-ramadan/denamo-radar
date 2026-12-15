'use client';

import { useEffect, useRef, useState } from 'react';

import { appConfig } from '@/config/appConfig';

type UseDebouncedSearchParams = {
    debounceTime?: number;
};

type UseDebouncedSearchReturn = {
    searchInput: string;
    debouncedSearch: string;
    isDebouncing: boolean;
    handleSearchChange: (value: string) => void;
    resetSearch: () => void;
};

export default function useDebouncedSearch({
    debounceTime = appConfig.filter.defaultSearchDebounceTime,
}: UseDebouncedSearchParams = {}): UseDebouncedSearchReturn {
    const [searchInput, setSearchInput] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const debounceTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    function handleSearchChange(value: string): void {
        setSearchInput((current) => (current === value ? current : value));
    }

    function resetSearch(): void {
        if (debounceTimeoutRef.current) {
            clearTimeout(debounceTimeoutRef.current);
            debounceTimeoutRef.current = null;
        }
        setSearchInput('');
        setDebouncedSearch('');
    }

    useEffect(() => {
        if (debounceTimeoutRef.current) {
            clearTimeout(debounceTimeoutRef.current);
        }

        const trimmedSearch = searchInput.trim();
        if (trimmedSearch === debouncedSearch) return;

        debounceTimeoutRef.current = setTimeout(() => {
            setDebouncedSearch(trimmedSearch);
        }, debounceTime);

        return (): void => {
            if (debounceTimeoutRef.current) {
                clearTimeout(debounceTimeoutRef.current);
            }
        };
    }, [searchInput, debouncedSearch, debounceTime]);

    return {
        searchInput,
        debouncedSearch,
        isDebouncing: searchInput.trim() !== debouncedSearch,
        handleSearchChange,
        resetSearch,
    };
}
