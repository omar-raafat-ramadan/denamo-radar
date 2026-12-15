import type { JSX } from 'react';

import type { Row } from '@tanstack/react-table';

import type { Adaptive } from '@/components/types/Adaptive';
import type { FontAlignment } from '@/components/types/FontAlignment';

export type Column<TData> = {
    id: string;
    title: string;
    isRequired?: boolean;
    className?: string;
    isSortable?: boolean;
    canHide?: boolean;
    defaultVisible?: boolean;
    renderCell?: (row: Row<TData>) => JSX.Element | null | undefined;
    alignment?: Adaptive<FontAlignment>;
    cellClassName?: string;
    size?: number;
    minSize?: number;
    maxSize?: number;
    isSticky?: boolean;
    permissionKey?: string;
};
