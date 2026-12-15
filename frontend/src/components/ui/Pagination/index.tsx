import type { JSX } from 'react';
import React from 'react';

import { useQueryState } from 'nuqs';

import { testIds } from '@/components/constants/testIds';
import { cn } from '@/components/utils';
import { appConfig } from '@/config/appConfig';

import PaginationContainer from './components/PaginationContainer';
import PaginationContent from './components/PaginationContent';
import PaginationEllipsis from './components/PaginationEllipsis';
import PaginationItem from './components/PaginationItem';
import PaginationLink from './components/PaginationLink';
import PaginationNext from './components/PaginationNext';
import PaginationPrevious from './components/PaginationPrevious';
import type { PaginationProps } from './types/PaginationProps';

export default function Pagination({
    totalItems,
    defaultPage = 1,
    perPageKey = appConfig.filter.defaultPerPageQueryName,
    className,
    paginationKey = appConfig.filter.defaultPageQueryName,
    testId = testIds.pagination.base,
}: Omit<PaginationProps, 'currentPage'> & { defaultPage?: number }): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Constants
    // ----------------------------------------------------------------------------------------------------
    const [currentPage, setCurrentPage] = useQueryState(paginationKey, { defaultValue: defaultPage, parse: Number, shallow: false });
    const [perPage] = useQueryState(perPageKey, {
        defaultValue: appConfig.filter.defaultPerPage,
        parse: Number,
        shallow: false,
    });

    // ----------------------------------------------------------------------------------------------------
    // MARK: Functions
    // ----------------------------------------------------------------------------------------------------
    function generatePages(): (number | string)[] {
        const pages: (number | string)[] = [];
        const totalPages = Math.max(1, Math.ceil(totalItems / perPage));

        if (totalPages <= 7) {
            for (let index = 1; index <= totalPages; index++) {
                pages.push(index);
            }
        } else {
            // Always show first page
            pages.push(1);

            const start = Math.max(2, currentPage - 1);
            const end = Math.min(totalPages - 1, currentPage + 1);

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

    function handlePrevious(): void {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
        }
    }

    function handleNext(): void {
        if (currentPage < Math.ceil(totalItems / perPage)) {
            setCurrentPage(currentPage + 1);
        }
    }

    function handlePageChange(newPage: number): void {
        setCurrentPage(newPage);
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <PaginationContainer className={cn(className)} data-testid={testId}>
            <PaginationContent>
                <PaginationItem>
                    <PaginationPrevious onClick={handlePrevious} />
                </PaginationItem>

                {generatePages().map((page, index) => (
                    <PaginationItem key={index}>
                        {page === '...' ? (
                            <PaginationEllipsis />
                        ) : (
                            <PaginationLink isActive={page === currentPage} onClick={() => handlePageChange(page as number)}>
                                {page}
                            </PaginationLink>
                        )}
                    </PaginationItem>
                ))}

                <PaginationItem>
                    <PaginationNext onClick={handleNext} />
                </PaginationItem>
            </PaginationContent>
        </PaginationContainer>
    );
}
