import { useMemo } from 'react';

interface PaginationResult<T> {
    currentPage: number;
    totalPages: number;
    paginatedItems: T[];
    startIndex: number;
    endIndex: number;
    totalItems: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
}

export function usePagination<T>(
    items: T[],
    currentPage: number,
    itemsPerPage: number = 5
): PaginationResult<T> {
    return useMemo(() => {
        const totalItems = items.length;
        const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
        const safePage = Math.min(Math.max(1, currentPage), totalPages);
        const startIndex = (safePage - 1) * itemsPerPage;
        const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
        const paginatedItems = items.slice(startIndex, endIndex);

        return {
            currentPage: safePage,
            totalPages,
            paginatedItems,
            startIndex,
            endIndex,
            totalItems,
            hasNextPage: safePage < totalPages,
            hasPrevPage: safePage > 1,
        };
    }, [items, currentPage, itemsPerPage]);
}
