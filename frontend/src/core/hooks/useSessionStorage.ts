'use client';

import { useCallback, useState } from 'react';

function readSessionStorage<T>(key: string, initialValue: T): T {
    if (typeof window === 'undefined') return initialValue;
    try {
        const item = window.sessionStorage.getItem(key);
        return item ? (JSON.parse(item) as T) : initialValue;
    } catch {
        return initialValue;
    }
}

export default function useSessionStorage<T>(
    key: string,
    initialValue: T
): [T, (value: T | ((prev: T) => T)) => void, () => void] {
    const [storedValue, setStoredValue] = useState<T>(() => readSessionStorage(key, initialValue));

    const setValue = useCallback(
        (value: T | ((prev: T) => T)) => {
            setStoredValue((prev) => {
                const next = value instanceof Function ? value(prev) : value;
                try {
                    window.sessionStorage.setItem(key, JSON.stringify(next));
                } catch {
                    // ignore quota / private mode failures
                }
                return next;
            });
        },
        [key]
    );

    const remove = useCallback(() => {
        try {
            window.sessionStorage.removeItem(key);
        } catch {
            // ignore
        }
        setStoredValue(initialValue);
    }, [initialValue, key]);

    return [storedValue, setValue, remove];
}
