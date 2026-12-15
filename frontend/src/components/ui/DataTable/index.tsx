/* eslint-disable */
'use client';

import type { JSX } from 'react';
import { Fragment, useEffect, useMemo, useRef, useState } from 'react';

import Checkbox from '@/components/ui/Checkbox';
import TableBody from '@/components/ui/Table/components/TableBody';
import TableCell from '@/components/ui/Table/components/TableCell';
import TableHead from '@/components/ui/Table/components/TableHead';
import TableHeader from '@/components/ui/Table/components/TableHeader';
import TableRoot from '@/components/ui/Table/components/TableRoot';
import TableRow from '@/components/ui/Table/components/TableRow';
import { cn } from '@/components/utils';
import { appConfig } from '@/config/appConfig';
import type { Meta } from '@/core/http/types/Meta';
import type {
    ColumnDef,
    ColumnFiltersState,
    ColumnSort,
    Row,
    RowSelectionState,
    SortingState,
    Updater,
    VisibilityState,
} from '@tanstack/react-table';
import {
    flexRender,
    getCoreRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
} from '@tanstack/react-table';
import Link from 'next/link';
import { useQueryState } from 'nuqs';

import VStack from '@/components/layout/VStack';
import { Loader2 } from 'lucide-react';
import Empty from '../Empty';
import Text from '../Text';
import DataTableColumnHeader from './components/DataTableColumnHeader';
import DataTablePagination from './components/DataTablePagination';
import DataTableToolbar from './components/DataTableToolbar';
import type { Column } from './types/Column';
import type { ToolbarProps } from './types/ToolbarProps';

type DataTableProps<TData> = {
    columns: Column<TData>[];
    data: TData[];

    // Toolbar
    toolbar?: ToolbarProps<TData>;

    // Visual
    className?: string;
    tableClassName?: string;
    loading?: boolean;
    emptyTitle?: string;
    emptyMessage?: string;
    customRenderRow?: (row: Row<TData>) => JSX.Element;
    renderExpandedRow?: (row: Row<TData>) => JSX.Element | null;
    renderExpandedRows?: (row: Row<TData>) => JSX.Element | null;
    isRowExpanded?: (row: Row<TData>) => boolean;

    // Navigation
    getRowHref?: (row: TData) => string; // Function to generate URL for each row
    rowHrefPermissionKey?: string;

    // Pagination (server-aware)
    pagination?: {
        meta: Meta | null;
        paginationKey?: string; // kept for future URL sync if needed
        onPageChange?: (page: number) => void; // server callback (1-based)
    };

    // Selection
    selectable?: {
        getRowId: (row: TData) => string;
        selectedItems: TData[];
        onSelectedItemsChange: (items: TData[]) => void;
        canSelect?: (row: TData) => boolean;
    };

    pageKey?: string;
    perPageKey?: string;
    sortByKey?: string;
    orderByKey?: string;
    showPagination?: boolean;
    initialPerPage?: number;
    /** Pin pagination below a flex-grown, vertically scrollable table body */
    scrollable?: boolean;
};

export function DataTable<TData, TValue>({
    columns,
    data,
    className,
    tableClassName,
    loading = false,
    emptyTitle = 'No results.',
    emptyMessage = "We couldn't find any results. Please try again with different filters.",
    toolbar,
    pagination,
    getRowHref,
    rowHrefPermissionKey,
    customRenderRow,
    renderExpandedRow,
    renderExpandedRows,
    isRowExpanded,
    selectable,
    pageKey,
    perPageKey,
    sortByKey,
    orderByKey,
    showPagination = true,
    initialPerPage = appConfig.filter.defaultPerPage,
    scrollable = false,
}: DataTableProps<TData>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Query States
    // ----------------------------------------------------------------------------------------------------

    // Radar has no per-column/row permissions; everything is readable.
    const checkHasReadPermission = (_permissionKey: string): boolean => true;

    const isSelectable = !!selectable;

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

    // Validate that sortBy column exists in the columns array
    const validSortBy = sortBy && columns.some((col) => col.id === sortBy) ? sortBy : null;

    const [sorting, setSorting] = useState<SortingState>(() =>
        validSortBy && orderBy ? [{ id: validSortBy, desc: orderBy === 'desc' }] : []
    );
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
    const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
    const rowLinkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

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
    // MARK: Helper Functions
    // ----------------------------------------------------------------------------------------------------
    function handleRowSelectionChange(updaterOrValue: Updater<RowSelectionState> | RowSelectionState): void {
        if (!selectable) return;
        const nextSelection =
            typeof updaterOrValue === 'function'
                ? (updaterOrValue as (old: RowSelectionState) => RowSelectionState)(rowSelection)
                : updaterOrValue;

        setRowSelection(nextSelection);

        const getId = selectable.getRowId;
        const selectedIdSet = new Set(
            Object.entries(nextSelection)
                .filter(([, v]) => !!v)
                .map(([id]) => id)
        );

        // Keep selected items from other pages (already cached in selectedItems)
        const keptFromOtherPages = (selectable.selectedItems ?? []).filter((item) => selectedIdSet.has(getId(item)));

        // Add/refresh selected items from the current page data
        const selectedFromCurrentPage = data.filter((row) => selectedIdSet.has(getId(row)));

        // De-dupe by id (current page wins)
        const byId = new Map<string, TData>();
        for (const item of keptFromOtherPages) byId.set(getId(item), item);
        for (const item of selectedFromCurrentPage) byId.set(getId(item), item);

        selectable.onSelectedItemsChange(Array.from(byId.values()));
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Table Definition
    // ----------------------------------------------------------------------------------------------------
    const selectColumn: ColumnDef<TData, TValue> = {
        id: 'select',
        header: ({ table }) => (
            <Checkbox
                checked={table.getIsAllPageRowsSelected()}
                onCheckedChange={(checked) => table.toggleAllPageRowsSelected(!!checked)}
                aria-label="Select all"
            />
        ),
        cell: ({ row }) => (
            <Checkbox checked={row.getIsSelected()} onCheckedChange={(checked) => row.toggleSelected(!!checked)} aria-label="Select row" />
        ),
        size: 12,
        maxSize: 12,
        enableSorting: false,
        enableHiding: false,
    };

    const dataColumns: ColumnDef<TData, TValue>[] = columns
        .filter((definedColumn) => {
            if (definedColumn.permissionKey) {
                return checkHasReadPermission(definedColumn.permissionKey);
            }
            return true;
        })
        .map((definedColumn) => ({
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
        }));

    const columnsDef: ColumnDef<TData, TValue>[] = isSelectable ? [selectColumn, ...dataColumns] : dataColumns;

    const table = useReactTable({
        data,
        columns: columnsDef,
        getRowId: selectable?.getRowId,
        state: {
            sorting,
            columnFilters,
            columnVisibility,
            rowSelection,
            pagination: {
                pageIndex: page - 1, // 0-based index
                pageSize: perPage,
            },
        },
        enableSorting: false,
        onSortingChange: (updater) => {
            const nextSorting = typeof updater === 'function' ? (updater as (old: SortingState) => SortingState)(sorting) : updater;
            setSorting(nextSorting);
            const top: ColumnSort | undefined = nextSorting[0];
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
        onRowSelectionChange: handleRowSelectionChange,
        enableRowSelection: (row) => selectable?.canSelect?.(row.original) ?? true,

        getCoreRowModel: getCoreRowModel(),
        // Only use client-side pagination if server-side pagination is not enabled
        ...(pagination ? {} : { getPaginationRowModel: getPaginationRowModel() }),
        getSortedRowModel: getSortedRowModel(),
    });

    // ----------------------------------------------------------------------------------------------------
    // MARK: Mini Components UI
    // ----------------------------------------------------------------------------------------------------
    function renderTableBody(): JSX.Element | JSX.Element[] {
        if (loading) {
            return (
                <TableRow>
                    <TableCell colSpan={columns.length} className="h-24 text-center">
                        <VStack alignItems="center" justify="center" gap={2} className="py-10">
                            <Loader2 className="w-12 h-12 animate-spin" />
                            <Text size="lg" weight="medium">
                                Loading...
                            </Text>
                            <Text size="sm" color="muted-foreground" className="w-1/2 text-center">
                                Please wait while we load the data.
                            </Text>
                        </VStack>
                    </TableCell>
                </TableRow>
            );
        }


        if (table.getRowModel().rows.length) {
            return table.getRowModel().rows.map((row) => {
                if (customRenderRow) {
                    return (
                        <Fragment key={row.id}>
                            {customRenderRow(row)}
                        </Fragment>
                    );
                }

                const href = getRowHref?.(row.original);
                const isClickable = !!href && (rowHrefPermissionKey ? checkHasReadPermission(rowHrefPermissionKey) : true);

                // Track mouse down position to detect drag vs click
                let mouseDownX = 0;
                let mouseDownY = 0;

                return (
                    <Fragment key={row.id}>
                        <TableRow
                            data-state={row.getIsSelected() && 'selected'}
                            className={isClickable ? 'cursor-pointer' : ''}
                            onMouseDown={(e) => {
                                // Store mouse position on mousedown
                                mouseDownX = e.clientX;
                                mouseDownY = e.clientY;
                            }}
                            onClick={(e) => {
                                // Don't navigate if clicking on interactive elements
                                const target = e.target as HTMLElement;

                                if (
                                    target.closest('button') ||
                                    target.closest('a') ||
                                    target.closest('[role="button"]') ||
                                    target.closest('[role="combobox"]') ||
                                    target.closest('[data-slot="input-group"]') ||
                                    target.closest('[data-slot="popover-content"]') ||
                                    target.closest('[data-stop-row-click]') ||
                                    target.closest('[role="menu"]') ||
                                    target.closest('[role="menuitem"]') ||
                                    target.closest('[role="dialog"]') ||
                                    target.closest('[data-slot="dialog-content"]') ||
                                    target.closest('[data-slot="dialog-portal"]')
                                ) {
                                    return;
                                }

                                // Don't navigate if user has selected text (they're trying to copy)
                                const selection = window.getSelection();
                                if (selection && selection.toString().length > 0) {
                                    return;
                                }

                                // Don't navigate if it was a drag (mouse moved significantly)
                                const mouseMoveX = Math.abs(e.clientX - mouseDownX);
                                const mouseMoveY = Math.abs(e.clientY - mouseDownY);
                                if (mouseMoveX > 5 || mouseMoveY > 5) {
                                    return;
                                }

                                if (isClickable) {
                                    rowLinkRefs.current[row.id]?.click()
                                }
                            }}
                        >
                            {row.getVisibleCells().map((cell, cellIndex) => {
                                const columnDef = columns.find((column) => column.id === cell.column.id);

                                return (
                                    <TableCell
                                        key={cell.id}
                                        className={columnDef?.cellClassName}
                                        isSticky={columnDef?.isSticky}
                                        data-state={row.getIsSelected() && 'selected'}
                                        style={{
                                            width: columnDef?.size ?? undefined,
                                            maxWidth: columnDef?.maxSize ?? undefined,
                                            overflow: 'hidden',
                                        }}
                                    >
                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        {isClickable && cellIndex === 0 && (
                                            <Link
                                                href={href}
                                                ref={(el) => {
                                                    rowLinkRefs.current[row.id] = el;
                                                }}
                                                className="sr-only"
                                                tabIndex={-1}
                                                aria-hidden
                                            >
                                                Open row
                                            </Link>
                                        )}
                                    </TableCell>
                                );
                            })}
                        </TableRow>
                        {isRowExpanded?.(row) && renderExpandedRows?.(row)}
                        {isRowExpanded?.(row) && !renderExpandedRows && renderExpandedRow && (
                            <TableRow>
                                <TableCell colSpan={row.getVisibleCells().length} className="bg-muted/50">
                                    {renderExpandedRow(row)}
                                </TableCell>
                            </TableRow>
                        )}
                    </Fragment>
                );
            });
        }
        return (
            <TableRow>
                <TableCell colSpan={columns.length} className="py-10 w-full">
                    <Empty
                        title={emptyTitle ?? 'No results found'}
                        description={emptyMessage ?? 'No data matches your criteria. Try adjusting filters or search.'}
                    />
                </TableCell>
            </TableRow>
        );
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Side Effects
    // ----------------------------------------------------------------------------------------------------
    useEffect(() => {
        if (!selectable) return;

        const getId = selectable.getRowId;
        const newRowSelection: RowSelectionState = {};

        // Convert selectedItems array to rowSelection object format
        (selectable.selectedItems ?? []).forEach((item) => {
            const id = getId(item);
            // Only include items that exist in current page data
            if (data.some((row) => getId(row) === id)) {
                newRowSelection[id] = true;
            }
        });

        setRowSelection(newRowSelection);
    }, [selectable?.selectedItems, data, selectable?.getRowId]);

    useEffect(() => {
        if (loading || !pageKey) return;
        const meta = pagination?.meta;
        if (!meta) return;
        const urlPage = page ?? 1;
        const lastPage = Math.max(1, meta.last_page);
        if (urlPage <= lastPage) return;
        table.setPageIndex(0);
        void setPage(1);
        pagination?.onPageChange?.(1);
    }, [loading, pagination?.meta, pagination?.onPageChange, pageKey, page, table, setPage]);

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div className={cn('w-full', scrollable && 'flex min-h-0 flex-col overflow-hidden', className)}>
            {toolbar && <DataTableToolbar<TData> toolbar={toolbar} table={table} originalColumns={columns} pageKey={pageKey} />}
            <div
                className={cn(
                    'rounded-md border',
                    scrollable &&
                        'h-min max-h-full min-h-0 overflow-x-auto overflow-y-auto overscroll-contain [&_[data-slot=table-container]]:overflow-visible [&_th]:bg-background [&_thead]:sticky [&_thead]:top-0 [&_thead]:z-20',
                    tableClassName,
                )}
            >
                <TableRoot>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                    const columnDef = columns.find((column) => column.id === header.id);
                                    return (
                                        <TableHead key={header.id} alignment={columnDef?.alignment} isSticky={columnDef?.isSticky}>
                                            {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                                        </TableHead>
                                    );
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>{renderTableBody()}</TableBody>
                </TableRoot>
            </div>
            {showPagination && pagination && pagination.meta && (
                <div className="shrink-0 pt-2">
                    <DataTablePagination
                    table={table}
                    meta={pagination.meta}
                    pageKey={pageKey}
                    perPageKey={perPageKey}
                    initialPerPage={initialPerPage}
                    onPageChange={(page) => {
                        setPage(page);
                        // Call external callback if provided
                        pagination.onPageChange?.(page);
                    }}
                    />
                </div>
            )}
        </div>
    );
}
