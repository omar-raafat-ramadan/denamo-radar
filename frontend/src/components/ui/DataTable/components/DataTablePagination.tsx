import { type JSX } from 'react';

import type { Table as ReactTable } from '@tanstack/react-table';
import { useQueryState } from 'nuqs';

import HStack from '@/components/layout/HStack';
import type { Option } from '@/components/types/Option';
import { appConfig } from '@/config/appConfig';
import type { Meta } from '@/core/http/types/Meta';

import PaginationContainer from '../../Pagination/components/PaginationContainer';
import PaginationContent from '../../Pagination/components/PaginationContent';
import PaginationEllipsis from '../../Pagination/components/PaginationEllipsis';
import PaginationItem from '../../Pagination/components/PaginationItem';
import PaginationLink from '../../Pagination/components/PaginationLink';
import PaginationNext from '../../Pagination/components/PaginationNext';
import PaginationPrevious from '../../Pagination/components/PaginationPrevious';
import SelectContent from '../../Select/components/SelectContent';
import SelectItem from '../../Select/components/SelectItem';
import SelectRoot from '../../Select/components/SelectRoot';
import SelectTrigger from '../../Select/components/SelectTrigger';
import SelectValue from '../../Select/components/SelectValue';
import Text from '../../Text';

type DataTablePaginationProps<TData> = {
    table: ReactTable<TData>;
    meta: Meta;
    onPageChange?: (page: number) => void; // 1-based page number for server-side
    pageKey?: string;
    perPageKey?: string;
    initialPerPage?: number;
};

function getTotalPages(meta: Meta): number {
    // meta.total is item count; convert to total pages using page_size
    const pages = Math.ceil((meta.total || 0) / (meta.per_page || 1));
    return Math.max(1, pages);
}

export default function DataTablePagination<TData>({
    table,
    meta,
    onPageChange,
    pageKey,
    perPageKey,
    initialPerPage = appConfig.filter.defaultPerPage,
}: DataTablePaginationProps<TData>): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States and Constants
    // ----------------------------------------------------------------------------------------------------
    const totalPages = getTotalPages(meta);
    const paginationKey = pageKey ?? appConfig.filter.defaultPageQueryName;
    const resolvedPerPageKey = perPageKey ?? appConfig.filter.defaultPerPageQueryName;
    const [page, setPage] = useQueryState(paginationKey, { defaultValue: appConfig.filter.defaultPage, parse: Number, shallow: false });
    const [perPage, setPerPage] = useQueryState(resolvedPerPageKey, {
        defaultValue: initialPerPage,
        parse: Number,
        shallow: false,
    });
    const perPageOptions: Option[] = [
        { id: 5, title: '5' },
        { id: 10, title: '10' },
        { id: 20, title: '20' },
        { id: 50, title: '50' },
        { id: 100, title: '100' },
    ];
    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function handlePrevious(): void {
        const current = page || meta.current_page || 1;
        const prev = Math.max(1, current - 1);
        if (prev !== current) {
            table.setPageIndex(prev - 1);
            setPage(prev);
            onPageChange?.(prev);
        }
    }

    function handleNext(): void {
        const current = page || meta.current_page || 1;
        const next = Math.min(totalPages, current + 1);
        if (next !== current) {
            table.setPageIndex(next - 1);
            setPage(next);
            onPageChange?.(next);
        }
    }
    function generatePages(): (number | string)[] {
        const pages: (number | string)[] = [];

        if (totalPages <= 7) {
            for (let index = 1; index <= totalPages; index++) {
                pages.push(index);
            }
        } else {
            // Always show first page
            pages.push(1);

            const activePage = page || meta.current_page || 1;
            const start = Math.max(2, activePage - 1);
            const end = Math.min(totalPages - 1, activePage + 1);

            // Add ellipsis after the range if there's a gap
            if (start > 2) {
                pages.push('...');
            }

            for (let index = start; index <= end; index++) {
                pages.push(index);
            }

            if (end < totalPages - 1) {
                pages.push('...');
            }

            pages.push(totalPages);
        }

        return pages;
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <HStack justify="between" alignItems="center" className="py-4 w-full">
            <Text color="muted-foreground" className="text-sm w-1/2">
                {`Showing ${meta.from ?? 0} - ${meta.to ?? 0} of ${meta.total} rows`}
            </Text>
            <HStack gap={2} justify="end">
                {/* Per Page */}
                <HStack gap={1} justify="end">
                    <Text>Per Page</Text>
                    <SelectRoot
                        value={String(perPage)}
                        onValueChange={(value) => {
                            setPerPage(Number(value));
                            setPage(1);
                            table.setPageIndex(0);
                            onPageChange?.(1);
                        }}
                    >
                        <SelectTrigger className="w-20">
                            <SelectValue placeholder="Per Page" />
                        </SelectTrigger>
                        <SelectContent>
                            {perPageOptions.map((option) => (
                                <SelectItem key={String(option.id)} value={String(option.id)}>
                                    {option.title}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </SelectRoot>
                </HStack>
                {/* Pagination */}
                <PaginationContainer className="w-auto">
                    <PaginationContent>
                        <PaginationItem>
                            <PaginationPrevious onClick={handlePrevious} />
                        </PaginationItem>

                        {generatePages().map((currentPage, index) => (
                            <PaginationItem key={index}>
                                {currentPage === '...' ? (
                                    <PaginationEllipsis />
                                ) : (
                                    <PaginationLink
                                        isActive={currentPage === page}
                                        onClick={() => {
                                            const pageNumber = currentPage as number;
                                            table.setPageIndex(pageNumber - 1);
                                            setPage(pageNumber);
                                            onPageChange?.(pageNumber);
                                        }}
                                    >
                                        {currentPage}
                                    </PaginationLink>
                                )}
                            </PaginationItem>
                        ))}

                        <PaginationItem>
                            <PaginationNext onClick={handleNext} />
                        </PaginationItem>
                    </PaginationContent>
                </PaginationContainer>
            </HStack>
        </HStack>
    );
}
