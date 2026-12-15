import type { JSX } from 'react';

import { ChevronLeft, ChevronRight } from 'lucide-react';

import type { Meta } from '@/core/http/types/Meta';

import PaginationContainer from '../Pagination/components/PaginationContainer';
import PaginationContent from '../Pagination/components/PaginationContent';
import PaginationEllipsis from '../Pagination/components/PaginationEllipsis';
import PaginationItem from '../Pagination/components/PaginationItem';
import PaginationLink from '../Pagination/components/PaginationLink';
import SelectContent from '../Select/components/SelectContent';
import SelectItem from '../Select/components/SelectItem';
import SelectRoot from '../Select/components/SelectRoot';
import SelectTrigger from '../Select/components/SelectTrigger';
import SelectValue from '../Select/components/SelectValue';

export type TablePaginationProps = {
    meta: Meta;
    onPageChange: (page: number) => void;
    onPerPageChange?: (perPage: number) => void;
    perPageOptions?: number[];
};

function getPages(current: number, last: number): (number | 'ellipsis')[] {
    if (last <= 7) return Array.from({ length: last }, (_, index) => index + 1);

    const start = Math.max(2, current - 1);
    const end = Math.min(last - 1, current + 1);
    const pages: (number | 'ellipsis')[] = [1];
    if (start > 2) pages.push('ellipsis');
    for (let page = start; page <= end; page++) pages.push(page);
    if (end < last - 1) pages.push('ellipsis');
    pages.push(last);
    return pages;
}

export default function TablePagination({
    meta,
    onPageChange,
    onPerPageChange,
    perPageOptions = [10, 20, 50],
}: TablePaginationProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const { current_page: current, last_page: last, total, from, to, per_page: perPage } = meta;

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div className="flex flex-col-reverse items-center justify-between gap-3 border-t px-4 py-3 sm:flex-row">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="tabular-nums">
                    Showing <span className="font-medium text-foreground">{from ?? 0}</span>–<span className="font-medium text-foreground">{to ?? 0}</span> of{' '}
                    <span className="font-medium text-foreground">{total}</span>
                </span>
                {onPerPageChange && <span className="hidden h-4 w-px bg-border sm:block" aria-hidden />}
                {onPerPageChange && (
                    <label className="hidden items-center gap-2 sm:flex">
                        Rows
                        <SelectRoot value={String(perPage)} onValueChange={(value) => onPerPageChange(Number(value))}>
                            <SelectTrigger size="sm" className="w-[4.5rem] bg-background" aria-label="Rows per page">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {perPageOptions.map((option) => (
                                    <SelectItem key={option} value={String(option)}>
                                        {option}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </SelectRoot>
                    </label>
                )}
            </div>

            <PaginationContainer className="mx-0 w-auto">
                <PaginationContent className="gap-1">
                    <PaginationItem>
                        <PaginationLink
                            size="icon"
                            className="size-8"
                            aria-label="Previous page"
                            disabled={current <= 1}
                            onClick={() => onPageChange(current - 1)}
                        >
                            <ChevronLeft />
                        </PaginationLink>
                    </PaginationItem>
                    {getPages(current, last).map((page, index) => (
                        <PaginationItem key={`${page}-${index}`}>
                            {page === 'ellipsis' ? (
                                <PaginationEllipsis className="size-8" />
                            ) : (
                                <PaginationLink
                                    size="icon"
                                    className="size-8 tabular-nums"
                                    isActive={page === current}
                                    onClick={() => onPageChange(page)}
                                >
                                    {page}
                                </PaginationLink>
                            )}
                        </PaginationItem>
                    ))}
                    <PaginationItem>
                        <PaginationLink
                            size="icon"
                            className="size-8"
                            aria-label="Next page"
                            disabled={current >= last}
                            onClick={() => onPageChange(current + 1)}
                        >
                            <ChevronRight />
                        </PaginationLink>
                    </PaginationItem>
                </PaginationContent>
            </PaginationContainer>
        </div>
    );
}
