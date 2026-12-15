import type { JSX } from 'react';
import { useEffect, useRef, useState } from 'react';

import { useQueryState } from 'nuqs';

import TextInput from '@/components/ui/TextInput';
import type { TextInputProps } from '@/components/ui/TextInput';
import { appConfig } from '@/config/appConfig';

export type SearchInputProps = Omit<TextInputProps, 'value' | 'onChange'> & {
    onPageReset?: () => void;
    debounceTime?: number;
    searchKey?: string;
};

export default function SearchInput({
    onPageReset,
    debounceTime = appConfig.filter.defaultSearchDebounceTime,
    searchKey = appConfig.filter.defaultSearchQueryName,
    placeholder = 'Search...',
    ...textInputProps
}: SearchInputProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const [search, setSearch] = useQueryState(searchKey, {
        defaultValue: '',
        clearOnDefault: true,
        shallow: false,
    });
    // Local input value for immediate UI updates (debounced before syncing to URL query state)
    const [inputValue, setInputValue] = useState(search);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    // Keep local input in sync if search changes externally (e.g., via back/forward or programmatic changes)
    useEffect(() => {
        if (search !== inputValue) {
            setInputValue(search);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchKey, search]);

    // Debounce syncing input -> URL query state
    useEffect(() => {
        // Clear any existing timeout
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        // Only debounce if inputValue differs from search
        if (inputValue !== search) {
            timeoutRef.current = setTimeout(() => {
                // Trim the value to prevent sending space-only strings to the backend
                const trimmedValue = inputValue.trim();
                // If trimmed value is empty, set to empty string (which will be cleared by clearOnDefault)
                void setSearch(trimmedValue === '' ? '' : trimmedValue);
                onPageReset?.();
            }, debounceTime);
        }

        return (): void => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [inputValue, debounceTime]);

    return (
        <TextInput
            placeholder={placeholder}
            value={inputValue}
            onChange={(event) => {
                setInputValue(event.target.value);
            }}
            {...textInputProps}
        />
    );
}

