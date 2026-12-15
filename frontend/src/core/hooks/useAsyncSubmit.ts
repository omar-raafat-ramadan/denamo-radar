'use client';

import { useRef, useState } from 'react';

type UseAsyncSubmitReturn<TArgs extends unknown[]> = {
    isSubmitting: boolean;
    run: (task: (...args: TArgs) => Promise<void>) => (...args: TArgs) => Promise<void>;
};

/**
 * Prevents duplicate concurrent submissions using a synchronous ref lock
 * paired with React state for UI loading/disabled indicators.
 */
export default function useAsyncSubmit<TArgs extends unknown[] = []>(): UseAsyncSubmitReturn<TArgs> {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const inFlightRef = useRef(false);

    function run(task: (...args: TArgs) => Promise<void>) {
        return async (...args: TArgs): Promise<void> => {
            if (inFlightRef.current) return;
            inFlightRef.current = true;
            setIsSubmitting(true);

            try {
                await task(...args);
            } finally {
                inFlightRef.current = false;
                setIsSubmitting(false);
            }
        };
    }

    return {
        isSubmitting,
        run,
    };
}
