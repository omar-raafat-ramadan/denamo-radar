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
    method,
    className,
    children,
    autoComplete,
}: FormProps<T>): JSX.Element {
    return (
        <form
            method={method}
            className={className}
            autoComplete={autoComplete}
            noValidate
            onSubmit={(e) => {
                e.preventDefault();
                void form.handleSubmit(async (data) => {
                    if (onSubmit.length === 0) {
                        await (onSubmit as () => void | Promise<void>)();
                    } else {
                        await (onSubmit as (data: T) => void | Promise<void>)(data);
                    }
                })(e);
            }}
        >
            {children}
        </form>
    );
}
