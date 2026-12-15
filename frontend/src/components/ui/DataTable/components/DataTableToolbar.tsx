import type { JSX } from 'react';

import type { useReactTable } from '@tanstack/react-table';
import { useQueryState } from 'nuqs';

import HStack from '@/components/layout/HStack';
import FilterDrawer from '@/components/shared/FilterDrawer';
import { appConfig } from '@/config/appConfig';

import type { Column } from '../types/Column';
import type { ToolbarProps } from '../types/ToolbarProps';

import DataTableColumnVisibilityMenu from './DataTableColumnVisibilityMenu';
import DataTableQuickFilterToggler from './DataTableQuickFilterToggler';
import SearchInput from './SearchInput';

type DataTableToolbarProps<TData> = {
    table: ReturnType<typeof useReactTable<TData>>;
    toolbar: ToolbarProps<TData>;
    originalColumns: Column<TData>[];
    pageKey?: string;
};

export default function DataTableToolbar<TData>({ toolbar, table, originalColumns, pageKey }: DataTableToolbarProps<TData>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States and Constants
    // ----------------------------------------------------------------------------------------------------
    const searchKey = toolbar.searchKey ?? appConfig.filter.defaultSearchQueryName;
    const resolvedPageKey = pageKey ?? appConfig.filter.defaultPageQueryName;
    const debounceTime = toolbar.searchDebounceMs ?? appConfig.filter.defaultSearchDebounceTime;
    const [_, setPage] = useQueryState(resolvedPageKey, {
        defaultValue: 1,
        parse: Number,
        history: 'push',
        shallow: false,
    });

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <HStack className="w-full py-4" gap={2} justify="between" wrap="nowrap">
            <HStack justify="start" className="min-w-0 flex-1" gap={2} wrap="nowrap">
                <div className="w-60 shrink-0 md:w-80">
                    <SearchInput
                        debounceTime={debounceTime}
                        searchKey={searchKey}
                        placeholder={toolbar.searchPlaceholder ?? 'Search...'}
                        className={toolbar.searchClassName ?? 'w-full'}
                        onPageReset={() => {
                            void setPage(1);
                        }}
                    />
                </div>

                <div className="hidden min-w-0 flex-1 overflow-x-auto md:block">
                    {toolbar.quickFilterItemsProps && (
                        <DataTableQuickFilterToggler
                            quickFilterItems={toolbar.quickFilterItemsProps.quickFilterItems}
                            name={toolbar.quickFilterItemsProps.name}
                            defaultValue={toolbar.quickFilterItemsProps.defaultValue}
                            pageKey={resolvedPageKey}
                        />
                    )}
                </div>
                {toolbar.renderToolbarContent && <div className="shrink-0">{toolbar.renderToolbarContent()}</div>}
            </HStack>
            <HStack justify="end" className="w-fit shrink-0" gap={1} wrap="nowrap">
                {toolbar.renderFilterDrawer && (
                    <FilterDrawer
                        showResetFiltersButton={toolbar.showResetFiltersButton}
                        resetFilters={toolbar.resetFilters}
                    >
                        {toolbar.renderFilterDrawer()}
                    </FilterDrawer>
                )}
                {(toolbar.hasColumnVisibilityMenu && toolbar.renderColumnVisibilityMenu?.(table)) ?? (
                    <DataTableColumnVisibilityMenu table={table} originalColumns={originalColumns} />
                )}
            </HStack>
        </HStack>
    );
}
