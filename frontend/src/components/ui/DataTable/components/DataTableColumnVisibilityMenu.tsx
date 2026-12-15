import type { JSX } from 'react';
import { useMemo, useState } from 'react';

import type { Table, Column as TableColumn } from '@tanstack/react-table';
import { Check, SlidersVertical } from 'lucide-react';

import HStack from '@/components/layout/HStack';

import { Button } from '../../Button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../../DropdownMenu';
import type { Column } from '../types/Column';

type DataTableColumnVisibilityMenuProps<TData> = {
    table: Table<TData>;
    originalColumns: Column<TData>[];
};

export default function DataTableColumnVisibilityMenu<TData>({
    table,
    originalColumns,
}: DataTableColumnVisibilityMenuProps<TData>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States and Constants
    // ----------------------------------------------------------------------------------------------------
    const columns = useMemo(() => table.getAllColumns().filter((column) => column.getCanHide()), [table]);

    const [visibleColumns, setVisibleColumns] = useState<TableColumn<TData>[]>(columns.filter((column) => column.getIsVisible()));

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function handleColumnVisibilityChange(column: TableColumn<TData>): void {
        column.toggleVisibility(!column.getIsVisible());
        setVisibleColumns((prev) => (prev.includes(column) ? prev.filter((col) => col.id !== column.id) : [...prev, column]));
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" className="">
                    <SlidersVertical />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                {columns.map((column) => (
                    <DropdownMenuItem
                        key={column.id}
                        className="capitalize"
                        onSelect={(e) => e.preventDefault()}
                        onClick={() => handleColumnVisibilityChange(column)}
                    >
                        <HStack justify="start" gap={2}>
                            <Check className={`size-4 ${visibleColumns.includes(column) ? '' : 'invisible'}`} />
                            {originalColumns.find((originalColumn) => originalColumn.id === column.id)?.title}
                        </HStack>
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
