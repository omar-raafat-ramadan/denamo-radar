'use client';

import type { JSX, ReactNode } from 'react';

import { type FieldValues, type UseFormReturn } from 'react-hook-form';

type FormProps<T extends FieldValues> = {
    form: UseFormReturn<T>;
    onSubmit: (() => void) | ((data: T) => void);
    children: ReactNode;
    method?: 'POST' | 'PUT' | 'DELETE' | 'PATCH';
    className?: string;
    autoComplete?: 'on' | 'off';
};

export default function Form<T extends FieldValues>({
    form,
    onSubmit,
    method = 'POST',
    className,
    children,
    autoComplete,
}: FormProps<T>): JSX.Element {
    return (
        <form
            method={method}
            className={className}
            autoComplete={autoComplete}
            onSubmit={(e) => {
                e.preventDefault();
                void form.handleSubmit((data) => {
                    if (onSubmit.length === 0) {
                        (onSubmit as () => void)();
                    } else {
                        (onSubmit as (data: T) => void)(data);
                    }
                })(e);
            }}
        >
            {children}
        </form>
    );
}
