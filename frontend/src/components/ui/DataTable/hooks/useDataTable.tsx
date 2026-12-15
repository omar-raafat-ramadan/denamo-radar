'use client';

import { useMemo, useState } from 'react';

import type { ColumnDef, ColumnFiltersState, ColumnSort, SortingState, Table, VisibilityState } from '@tanstack/react-table';
import { getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable } from '@tanstack/react-table';
import { useQueryState } from 'nuqs';

import { appConfig } from '@/config/appConfig';

import DataTableColumnHeader from '../components/DataTableColumnHeader';
import type { Column } from '../types/Column';

// ----------------------------------------------------------------------------------------------------
// MARK: Types
// ----------------------------------------------------------------------------------------------------

export type UseDataTableOptions<TData> = {
    columns: Column<TData>[];
    data: TData[];
    hasPagination?: boolean;
    pageKey?: string;
    perPageKey?: string;
    sortByKey?: string;
    orderByKey?: string;
    searchKey?: string;
};

export type UseDataTableReturn<TData, TValue = unknown> = {
    table: Table<TData>;
    columnsDef: ColumnDef<TData, TValue>[];
    setPage: (page: number | null) => Promise<URLSearchParams | null>;
};

// ----------------------------------------------------------------------------------------------------
// MARK: Hook
// ----------------------------------------------------------------------------------------------------

export function useDataTable<TData, TValue = unknown>({
    columns,
    data,
    hasPagination = false,
    pageKey,
    perPageKey,
    sortByKey,
    orderByKey,
    searchKey,
}: UseDataTableOptions<TData>): UseDataTableReturn<TData, TValue> {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Query States
    // ----------------------------------------------------------------------------------------------------
    const [page, setPage] = useQueryState(pageKey ?? appConfig.filter.defaultPageQueryName, {
        defaultValue: appConfig.filter.defaultPage,
        parse: Number,
        clearOnDefault: true,
        shallow: false,
    });

    const [perPage] = useQueryState(perPageKey ?? appConfig.filter.defaultPerPageQueryName, {
        defaultValue: appConfig.filter.defaultPerPage,
        parse: Number,
        clearOnDefault: true,
        shallow: false,
    });

    const [search] = useQueryState(searchKey ?? appConfig.filter.defaultSearchQueryName, {
        defaultValue: appConfig.filter.defaultSearch,
        clearOnDefault: true,
        shallow: false,
    });

    const [sortBy, setSortBy] = useQueryState(sortByKey ?? appConfig.filter.defaultSortByQueryName, {
        defaultValue: appConfig.filter.defaultSortBy,
        clearOnDefault: true,
        shallow: false,
    });

    const [orderBy, setOrderBy] = useQueryState(orderByKey ?? appConfig.filter.defaultOrderByQueryName, {
        defaultValue: appConfig.filter.defaultOrderBy,
        clearOnDefault: true,
        shallow: false,
    });

    // ----------------------------------------------------------------------------------------------------
    // MARK: Local States
    // ----------------------------------------------------------------------------------------------------
    const [sorting, setSorting] = useState<SortingState>(() => (sortBy && orderBy ? [{ id: sortBy, desc: orderBy === 'desc' }] : []));
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
    const [rowSelection, setRowSelection] = useState({});
    const [globalFilter, setGlobalFilter] = useState<string>(search);

    // ----------------------------------------------------------------------------------------------------
    // MARK: Column Visibility State
    // ----------------------------------------------------------------------------------------------------
    const defaultColumnVisibility = useMemo<VisibilityState>(
        () =>
            columns.reduce<VisibilityState>((acc, column) => {
                // defaultVisible: true by default unless explicitly set to false
                const isVisible = column.defaultVisible === undefined ? true : column.defaultVisible;
                acc[column.id] = isVisible;
                return acc;
            }, {}),
        [columns]
    );

    const [columnVisibility, setColumnVisibility] = useState<VisibilityState>(defaultColumnVisibility);

    // ----------------------------------------------------------------------------------------------------
    // MARK: Table Definition
    // ----------------------------------------------------------------------------------------------------
    const columnsDef: ColumnDef<TData, TValue>[] = useMemo(
        () =>
            columns.map((definedColumn) => ({
                id: definedColumn.id,
                header: ({ column }) => (
                    <DataTableColumnHeader<TData, TValue>
                        column={column}
                        title={definedColumn.title}
                        isSortable={definedColumn.isSortable}
                        isRequired={definedColumn.isRequired}
                    />
                ),
                accessorKey: definedColumn.id,
                enableHiding: definedColumn.canHide === undefined ? true : definedColumn.canHide,
                meta: {
                    headerAlignment: definedColumn.alignment ?? 'start',
                },
                maxSize: definedColumn.maxSize ?? undefined,
                minSize: definedColumn.minSize ?? undefined,
                size: definedColumn.size ?? undefined,
                cell: ({ row }) => definedColumn.renderCell?.(row) ?? <span className="font-medium">{row.getValue(definedColumn.id)}</span>,
            })),
        [columns]
    );

    const table = useReactTable({
        data,
        columns: columnsDef,

        state: {
            sorting,
            columnFilters,
            columnVisibility,
            rowSelection,
            globalFilter,
            pagination: {
                pageIndex: page - 1, // 0-based index
                pageSize: perPage,
            },
        },

        onSortingChange: (updater) => {
            const nextSorting = typeof updater === 'function' ? (updater as (old: SortingState) => SortingState)(sorting) : updater;
            setSorting(nextSorting);
            const top: ColumnSort | undefined = nextSorting[0];
            // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
            if (top) {
                setSortBy(top.id);
                setOrderBy(top.desc ? 'desc' : 'asc');
            } else {
                setSortBy(null);
                setOrderBy(null);
            }
            // reset to first page
            setPage(1);
        },

        onColumnFiltersChange: setColumnFilters,
        onColumnVisibilityChange: setColumnVisibility,
        onRowSelectionChange: setRowSelection,
        onGlobalFilterChange: setGlobalFilter,

        getCoreRowModel: getCoreRowModel(),
        // Only use client-side pagination if server-side pagination is not enabled
        ...(hasPagination ? {} : { getPaginationRowModel: getPaginationRowModel() }),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
    });

    return {
        table,
        columnsDef,
        setPage,
    };
}
