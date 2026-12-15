import type { ReactNode } from 'react';

export type RadioGroupOptions = {
    id: string;
    value: string | boolean;
    label?: ReactNode;
    isDisabled?: boolean;
};
