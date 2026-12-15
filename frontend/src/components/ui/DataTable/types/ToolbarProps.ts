import type { JSX } from 'react';

import type { Table, useReactTable } from '@tanstack/react-table';

import type { DataTableQuickFilterTogglerProps } from './DataTableQuickFilterTogglerProps';

export type ToolbarProps<TData> = {
    searchKey?: string;
    searchPlaceholder?: string;
    searchDebounceMs?: number;
    searchClassName?: string;
    hasColumnVisibilityMenu?: boolean;
    renderColumnVisibilityMenu?: (table: Table<TData>) => JSX.Element | null | undefined;
    renderToolbar?: (table: ReturnType<typeof useReactTable<TData>>) => JSX.Element;
    renderFilterDrawer?: () => JSX.Element;
    showResetFiltersButton?: boolean;
    resetFilters?: () => void;
    quickFilterItemsProps?: DataTableQuickFilterTogglerProps;
    renderToolbarContent?: () => JSX.Element;
};
