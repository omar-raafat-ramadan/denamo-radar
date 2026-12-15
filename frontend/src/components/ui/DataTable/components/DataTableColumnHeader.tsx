'use client';

import type { JSX } from 'react';

import type { Column } from '@tanstack/react-table';
import { ChevronDown, ChevronUp, ChevronsUpDown } from 'lucide-react';

import { Button } from '../../Button';
import Text from '../../Text';

type Props<TData, TValue> = {
    column: Column<TData, TValue>;
    title: string;
    isSortable?: boolean;
    isRequired?: boolean;
};

export default function DataTableColumnHeader<TData, TValue>({
    column,
    title,
    isSortable,
    isRequired,
}: Props<TData, TValue>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States and Constants
    // ----------------------------------------------------------------------------------------------------
    const isSorted = column.getIsSorted(); // false | 'asc' | 'desc'

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function handleSort(): void {
        if (!isSortable) return;
        if (isSorted === false) {
            // go to ascending first
            column.toggleSorting(false);
            return;
        }
        if (isSorted === 'asc') {
            // then descending
            column.toggleSorting(true);
            return;
        }
        // finally clear sorting
        column.clearSorting();
    }

    function renderSortIcon(): JSX.Element {
        if (isSorted === 'asc') {
            return <ChevronUp className="h-4 w-4 opacity-60" />;
        }
        if (isSorted === 'desc') {
            return <ChevronDown className="h-4 w-4 opacity-60" />;
        }
        return <ChevronsUpDown className="h-4 w-4 opacity-60" />;
    }
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Button variant="ghost" className={'p-0 h-auto font-medium inline-flex gap-1'} onClick={handleSort}>
            <>
                {title}
                {isRequired ? <Text color="destructive" size="sm">*</Text> : null}
            </>
            {isSortable && renderSortIcon()}
        </Button>
    );
}
